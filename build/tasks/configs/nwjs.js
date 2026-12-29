const platforms = require( "../common/platforms" );
const year = new Date().getFullYear();


module.exports = {
	options: {
		cacheDir: "<%= dir.cache %>",
		srcDir  : "<%= dir.tmp_prod %>",
		flavor  : "normal",
		glob    : false,
		zip     : false
	},

	win64: {
		options: Object.assign( {}, platforms.getNwBuildTarget( "win64" ), {
			version: "0.123.0",
			outDir : "<%= dir.releases %>/<%= package.name %>/win64",
			app: {
				icon: "<%= dir.resources %>/icons/icon-16-32-48-256.ico"
			}
		})
	},

	osx64: {
		options: Object.assign( {}, platforms.getNwBuildTarget( "osx64" ), {
			version: "0.123.0",
			outDir : "<%= dir.releases %>/<%= package.name %>/osx64",
			app: {
				icon               : "<%= dir.resources %>/icons/icon-1024.icns",
				CFBundleIdentifier : "<%= main['app-identifier'] %>",
				CFBundleName       : "<%= main['display-name'] %>",
				CFBundleDisplayName: "<%= main['display-name'] %>",
				LSApplicationCategoryType: "public.app-category.entertainment",
				LSFileQuarantineEnabled: false,
				NSHumanReadableCopyright: `Copyright ${year} <%= package.author %> (<%= package.license %>)`,
			}
		})
	},
	osxarm64: {
		options: Object.assign( {}, platforms.getNwBuildTarget( "osxarm64" ), {
			version: "0.123.0",
			outDir : "<%= dir.releases %>/<%= package.name %>/osxarm64",
			app: {
				icon               : "<%= dir.resources %>/icons/icon-1024.icns",
				CFBundleIdentifier : "<%= main['app-identifier'] %>",
				CFBundleName       : "<%= main['display-name'] %>",
				CFBundleDisplayName: "<%= main['display-name'] %>",
				LSApplicationCategoryType: "public.app-category.entertainment",
				LSFileQuarantineEnabled: false,
				NSHumanReadableCopyright: `Copyright ${year} <%= package.author %> (<%= package.license %>)`,
			}
		})
	},

	linux64: {
		options: Object.assign( {}, platforms.getNwBuildTarget( "linux64" ), {
			version: "0.123.0",
			outDir : "<%= dir.releases %>/<%= package.name %>/linux64"
		})
	},
	linuxarm64: {
		options: Object.assign( {}, platforms.getNwBuildTarget( "linuxarm64" ), {
			version: "0.123.0",
			outDir : "<%= dir.releases %>/<%= package.name %>/linuxarm64"
		})
	}
};
