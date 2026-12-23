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

	win32: {
		options: Object.assign( {}, platforms.getNwBuildTarget( "win32" ), {
			version: "0.123.0",
			outDir : "<%= dir.releases %>/<%= package.name %>/win32",
			app: {
				icon: "<%= dir.resources %>/icons/icon-16-32-48-256.ico"
			}
		})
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

	linux32: {
		options: Object.assign( {}, platforms.getNwBuildTarget( "linux32" ), {
			version: "0.123.0",
			outDir : "<%= dir.releases %>/<%= package.name %>/linux32"
		})
	},
	linux64: {
		options: Object.assign( {}, platforms.getNwBuildTarget( "linux64" ), {
			version: "0.123.0",
			outDir : "<%= dir.releases %>/<%= package.name %>/linux64"
		})
	}
};
