module.exports = {
	options: {
		win64: {
			before: [
				"clean:release_win64"
			],
			after: [
				"clean:release_assets_win64",
			]
		},

		osx64: {
			before: [
				"clean:release_osx64"
			],
			after: [
				"clean:release_assets_osx64",
				"shell:permissions_osx64"
			]
		},
		osxarm64: {
			before: [
				"clean:release_osxarm64"
			],
			after: [
				"clean:release_assets_osxarm64",
				"shell:permissions_osxarm64"
			]
		},

		linux64: {
			before: [
				"clean:release_linux64"
			],
			after: [
				"clean:release_assets_linux64",
				"copy:scripts_linux64",
				"copy:icons_linux64",
				"copy:assets_linux64",
				"shell:permissions_linux64"
			]
		},
		linuxarm64: {
			before: [
				"clean:release_linuxarm64"
			],
			after: [
				"clean:release_assets_linuxarm64",
				"copy:scripts_linuxarm64",
				"copy:icons_linuxarm64",
				"copy:assets_linuxarm64",
				"shell:permissions_linuxarm64"
			]
		}
	}
};
