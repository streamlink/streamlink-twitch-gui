#!/usr/bin/env bash
set -eu

# this build script is meant to be run by the dist:appimage_{linux64,linuxarm64} grunt tasks
# don't run it directly unless you know what you're doing

NAME="${1}"
VERSION="${2}"
ARCH="${3}"
DOCKER_IMAGE="${4}"
DOCKER_DIGEST="${5}"
INPUT="${6}"
OUTPUT="${7}"


# ----


DOCKER_SCRIPT="$(dirname "$(readlink -f "${0}")")/build-docker.sh"
# shellcheck disable=SC2064
TEMP=$(mktemp -d) && trap "rm -rf -- '${TEMP}'" EXIT || exit 255


build() {
  local updateinfo="${NAME}-*-${ARCH}.AppImage.zsync"

  docker run \
    --interactive \
    --rm \
    --user "$(id -u):$(id -g)" \
    --volume "${INPUT}:/app:ro" \
    --volume "${TEMP}:/build:rw" \
    --workdir "/build" \
    --env SOURCE_DATE_EPOCH \
    --env NAME="${NAME}" \
    --env VERSION="${VERSION}" \
    --env ARCH="${ARCH}" \
    --env UPDATEINFO="${GITHUB_REPOSITORY:+gh-releases-zsync|${GITHUB_REPOSITORY/\//|}|latest|${updateinfo}}" \
    "${DOCKER_IMAGE}@${DOCKER_DIGEST}" \
    /usr/bin/bash \
    < "${DOCKER_SCRIPT}"

  cp -a -t "${OUTPUT}/" "${TEMP}/"*.AppImage*
}

build
