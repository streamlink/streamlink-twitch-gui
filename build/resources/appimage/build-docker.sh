#!/usr/bin/env bash
set -eu

UPDATEINFO="${UPDATEINFO:-}"

INPUT=/app
APPDIR=/build/AppDir


# ----


[[ -f /.dockerenv ]] || { echo >&2 "This script is supposed to be run from build.sh inside a docker container"; exit 1; }


prepare_appimage() {
  mkdir -p "${APPDIR}/opt/${NAME}"
  cp -a -t "${APPDIR}/opt/${NAME}/" "${INPUT}/"*

  # copy licenses
  install -Dm644 \
    -t "${APPDIR}/usr/share/licenses/${NAME}/" \
    "${APPDIR}/opt/${NAME}/package.nw/LICENSE.txt" \
    "${APPDIR}/opt/${NAME}/credits.html"

  # copy appstream metainfo
  install -Dm644 \
    -t "${APPDIR}/usr/share/metainfo/" \
    "${APPDIR}/opt/${NAME}/${NAME}.appdata.xml"

  # copy icons
  for res in 16 32 48 64 128 256; do
    install -Dm644 \
      "${APPDIR}/opt/${NAME}/icons/icon-${res}.png" \
      "${APPDIR}/usr/share/icons/hicolor/${res}x${res}/apps/${NAME}.png"
  done

  # symlink root AppImage icons
  for link in "${APPDIR}/.DirIcon" "${APPDIR}/${NAME}.png"; do
    ln -sr "${APPDIR}/usr/share/icons/hicolor/256x256/apps/${NAME}.png" "${link}"
  done

  # create desktop file
  install -Dm644 /dev/stdin "${APPDIR}/usr/share/applications/${NAME}.desktop" <<EOF
[Desktop Entry]
Type=Application
Name=Streamlink Twitch GUI
GenericName=Twitch.tv browser for Streamlink
Comment=Browse Twitch.tv and watch streams in your videoplayer of choice
Keywords=streamlink;twitch;
Categories=AudioVideo;Network;
StartupWMClass=streamlink-twitch-gui
Exec=${NAME}
Icon=${NAME}
EOF

  # symlink root AppImage desktop file
  ln -sr "${APPDIR}/usr/share/applications/${NAME}.desktop" "${APPDIR}/${NAME}.desktop"

  # symlink executable
  mkdir -p "${APPDIR}/usr/bin"
  ln -sr "${APPDIR}/opt/${NAME}/${NAME}" "${APPDIR}/usr/bin/${NAME}"

  # AppRun
  install -m755 /dev/stdin "${APPDIR}/AppRun" <<EOF
#!/usr/bin/env bash
HERE=\$(dirname -- "\$(readlink -f -- "\${0}")")
export LD_LIBRARY_PATH="\${HERE}/opt/${NAME}\${LD_LIBRARY_PATH:+":\${LD_LIBRARY_PATH}"}"
exec "\${HERE}/usr/bin/${NAME}" "\${@}"
EOF

  # remove unneeded stuff
  rm -rf \
    "${APPDIR}/opt/${NAME}/"{add,remove}-menuitem.sh \
    "${APPDIR}/opt/${NAME}/"{package.nw/LICENSE.txt,credits.html} \
    "${APPDIR}/opt/${NAME}/${NAME}."{desktop,appdata.xml} \
    "${APPDIR}/opt/${NAME}/icons/"
}


build_appimage() {
  local filename="${NAME}-${VERSION}-linux-${ARCH}.AppImage"

  find "${APPDIR}" -exec touch --no-dereference "--date=${SOURCE_DATE_EPOCH:+@}${SOURCE_DATE_EPOCH:-now}" '{}' '+'

  /usr/local/bin/mksquashfs "${APPDIR}" AppDir.sqfs -comp zstd -root-owned -noappend -b 128k

  cp /usr/local/share/appimage/runtime runtime
  if [[ -n "${UPDATEINFO}" ]]; then
    objcopy --update-section .upd_info=<(echo -n "${UPDATEINFO}") runtime
    printf '\x41\x49\x02' | dd of=runtime bs=1 seek=8 count=3 conv=notrunc status=none
  fi

  cat runtime AppDir.sqfs > "${filename}"
  chmod +x "${filename}"

  if [[ -n "${UPDATEINFO}" ]]; then
    /usr/local/bin/zsyncmake2 -u "${filename}" "${filename}"
  fi

  sha256sum "${filename}"*
}


(
  set -x
  prepare_appimage
  build_appimage
)
