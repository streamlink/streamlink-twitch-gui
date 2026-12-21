module.exports = {
	options: {
		win32: {
			before: [
				"clean:release_win32"
			],
			after: [
				"clean:release_assets_win32",
			]
		},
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

		linux32: {
			before: [
				"clean:release_linux32"
			],
			after: [
				"clean:release_assets_linux32",
				"copy:scripts_linux32",
				"copy:icons_linux32",
				"copy:assets_linux32",
				"shell:permissions_linux32"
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
		}
	}
};
