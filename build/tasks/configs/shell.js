module.exports = {
	permissions_osx64: {
		command: [
			"cd '<%= dir.releases %>/<%= package.name %>/osx64'",
			"find . -type f -print0 | xargs -0 chmod -R g=u,o=u,g-w,o-w"
		].join( " && " )
	},
	permissions_osxarm64: {
		command: [
			"cd '<%= dir.releases %>/<%= package.name %>/osxarm64'",
			"find . -type f -print0 | xargs -0 chmod -R g=u,o=u,g-w,o-w"
		].join( " && " )
	},
	permissions_linux64: {
		command: [
			"cd '<%= dir.releases %>/<%= package.name %>/linux64'",
			"find . -type f -print0 | xargs -0 chmod -R g=u,o=u,g-w,o-w"
		].join( " && " )
	},
	permissions_linuxarm64: {
		command: [
			"cd '<%= dir.releases %>/<%= package.name %>/linuxarm64'",
			"find . -type f -print0 | xargs -0 chmod -R g=u,o=u,g-w,o-w"
		].join( " && " )
	},

	archive_win64: {
		command: [
			"bash '<%= dir.resources %>/archive/zip.sh'",
			"'<%= compress.win64.input %>'",
			"'<%= compress.win64.output %>'",
			"'<%= compress.win64.prefix %>'"
		].join( " " )
	},
	archive_osx64: {
		command: [
			"bash '<%= dir.resources %>/archive/tar-gzip.sh'",
			"'<%= compress.osx64.input %>'",
			"'<%= compress.osx64.output %>'",
			"'<%= compress.osx64.prefix %>'"
		].join( " " )
	},
	archive_osxarm64: {
		command: [
			"bash '<%= dir.resources %>/archive/tar-gzip.sh'",
			"'<%= compress.osxarm64.input %>'",
			"'<%= compress.osxarm64.output %>'",
			"'<%= compress.osxarm64.prefix %>'"
		].join( " " )
	},
	archive_linux64: {
		command: [
			"bash '<%= dir.resources %>/archive/tar-gzip.sh'",
			"'<%= compress.linux64.input %>'",
			"'<%= compress.linux64.output %>'",
			"'<%= compress.linux64.prefix %>'"
		].join( " " )
	},
	archive_linuxarm64: {
		command: [
			"bash '<%= dir.resources %>/archive/tar-gzip.sh'",
			"'<%= compress.linuxarm64.input %>'",
			"'<%= compress.linuxarm64.output %>'",
			"'<%= compress.linuxarm64.prefix %>'"
		].join( " " )
	},

	installer_win64: {
		command: [
			"mkdir -p \"<%= dir.tmp_installer %>\"",
			"makensis -v3 \"<%= dir.tmp_installer %>/win64installer/installer.nsi\""
		].join( " && " )
	},

	appimage_linux64: {
		command: [
			"bash '<%= dir.resources %>/appimage/build.sh'",
			"'<%= package.name %>'",
			"'<%= version %>'",
			"'<%= appimage.linux64.image %>'",
			"'<%= appimage.linux64.digest %>'",
			"'<%= appimage.linux64.input %>'",
			"'<%= appimage.linux64.output %>'",
			"<%= appimage.linux64.dependencies.map(d=>`'${d}'`).join(' ') %>"
		].join( " " )
	},
	appimage_linuxarm64: {
		command: [
			"bash '<%= dir.resources %>/appimage/build.sh'",
			"'<%= package.name %>'",
			"'<%= version %>'",
			"'<%= appimage.linuxarm64.image %>'",
			"'<%= appimage.linuxarm64.digest %>'",
			"'<%= appimage.linuxarm64.input %>'",
			"'<%= appimage.linuxarm64.output %>'",
			"<%= appimage.linuxarm64.dependencies.map(d=>`'${d}'`).join(' ') %>"
		].join( " " )
	},

	appimage_dependencies_linux64: {
		command: [
			"bash '<%= dir.resources %>/appimage/get-dependencies.sh'",
			"'<%= appimage.linux64.image %>'",
			"'<%= appimage.linux64.digest %>'",
			"'<%= appimage.linux64.input %>'"
		].join( " " )
	},
	appimage_dependencies_linuxarm64: {
		command: [
			"bash '<%= dir.resources %>/appimage/get-dependencies.sh'",
			"'<%= appimage.linuxarm64.image %>'",
			"'<%= appimage.linuxarm64.digest %>'",
			"'<%= appimage.linuxarm64.input %>'"
		].join( " " )
	}
};
