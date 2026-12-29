module.exports = {
	options: { force: true },

	dist: [
		"<%= dir.dist %>/**",
		"!<%= dir.dist %>"
	],

	tmp: [
		"<%= dir.tmp %>/**",
		"!<%= dir.tmp %>",
		"!<%= dir.tmp_dev %>",
		"!<%= dir.tmp_prod %>",
		"!<%= dir.tmp_test %>"
	],
	tmp_dev: [
		"<%= dir.tmp_dev %>/**",
		"!<%= dir.tmp_dev %>"
	],
	tmp_debug: [
		"<%= dir.tmp_prod %>/**",
		"!<%= dir.tmp_prod %>"
	],
	tmp_prod: [
		"<%= dir.tmp_prod %>/**",
		"!<%= dir.tmp_prod %>"
	],
	tmp_test: [
		"<%= dir.tmp_test %>/**",
		"!<%= dir.tmp_test %>"
	],
	tmp_coverage: [
		"<%= dir.tmp_coverage %>/**",
		"!<%= dir.tmp_coverage %>"
	],

	cache: [
		"<%= dir.cache %>/**",
		"!<%= dir.cache %>"
	],

	releases: [
		"<%= dir.releases %>/**",
		"!<%= dir.releases %>"
	],
	release_win64: [ "<%= dir.releases %>/<%= package.name %>/win64/**" ],
	release_osx64: [ "<%= dir.releases %>/<%= package.name %>/osx64/**" ],
	release_osxarm64: [ "<%= dir.releases %>/<%= package.name %>/osxarm64/**" ],
	release_linux64: [ "<%= dir.releases %>/<%= package.name %>/linux64/**" ],
	release_linuxarm64: [ "<%= dir.releases %>/<%= package.name %>/linuxarm64/**" ],

	release_assets_win64: [
		"<%= dir.releases %>/<%= package.name %>/win64/package.nw/bin/*",
		"!<%= dir.releases %>/<%= package.name %>/win64/package.nw/bin/win64",
	],
	release_assets_osx64: [
		"<%= dir.releases %>/<%= package.name %>/osx64/<%= package.name %>.app/Contents/Resources/app.nw/bin/*",
		"!<%= dir.releases %>/<%= package.name %>/osx64/<%= package.name %>.app/Contents/Resources/app.nw/bin/osx64",
	],
	release_assets_osxarm64: [
		"<%= dir.releases %>/<%= package.name %>/osxarm64/<%= package.name %>.app/Contents/Resources/app.nw/bin/*",
		"!<%= dir.releases %>/<%= package.name %>/osxarm64/<%= package.name %>.app/Contents/Resources/app.nw/bin/osxarm64",
	],
	release_assets_linux64: [
		"<%= dir.releases %>/<%= package.name %>/linux64/package.nw/bin/*",
		"!<%= dir.releases %>/<%= package.name %>/linux64/package.nw/bin/linux64",
	],
	release_assets_linuxarm64: [
		"<%= dir.releases %>/<%= package.name %>/linuxarm64/package.nw/bin/*",
		"!<%= dir.releases %>/<%= package.name %>/linuxarm64/package.nw/bin/linuxarm64",
	],

	installer_win64: [ "<%= dir.tmp_installer %>/win64installer/**" ]
};
