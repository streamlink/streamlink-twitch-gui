module.exports = {
	options: {
		archive_win64: {
			platform: "win64",
			tasks: [ "shell:archive_win64" ],
			checksum: "<%= compress.win64.output %>"
		},
		archive_osx64: {
			platform: "osx64",
			tasks: [ "shell:archive_osx64" ],
			checksum: "<%= compress.osx64.output %>"
		},
		archive_osxarm64: {
			platform: "osxarm64",
			tasks: [ "shell:archive_osxarm64" ],
			checksum: "<%= compress.osxarm64.output %>"
		},
		archive_linux64: {
			platform: "linux64",
			tasks: [ "shell:archive_linux64" ],
			checksum: "<%= compress.linux64.output %>"
		},
		archive_linuxarm64: {
			platform: "linuxarm64",
			tasks: [ "shell:archive_linuxarm64" ],
			checksum: "<%= compress.linuxarm64.output %>"
		},

		installer_win64: {
			platform: "win64",
			tasks: [
				"clean:installer_win64",
				"template:installer_win64",
				"shell:installer_win64"
			],
			checksum: "<%= dir.dist %>/<%= template.installer_win64.options.data.filename %>"
		},

		appimage_linux64: {
			platform: "linux64",
			tasks: [ "shell:appimage_linux64" ],
			checksum: "<%= appimage.linux64.output %>"
		},
		appimage_linuxarm64: {
			platform: "linuxarm64",
			tasks: [ "shell:appimage_linuxarm64" ],
			checksum: "<%= appimage.linuxarm64.output %>"
		}
	}
};
