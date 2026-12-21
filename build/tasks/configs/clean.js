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
	release_win32: [ "<%= dir.releases %>/<%= package.name %>/win32/**" ],
	release_win64: [ "<%= dir.releases %>/<%= package.name %>/win64/**" ],
	release_osx64: [ "<%= dir.releases %>/<%= package.name %>/osx64/**" ],
	release_linux32: [ "<%= dir.releases %>/<%= package.name %>/linux32/**" ],
	release_linux64: [ "<%= dir.releases %>/<%= package.name %>/linux64/**" ],

	release_assets_win32: [
		"<%= dir.releases %>/<%= package.name %>/win32/package.nw/bin/*",
		"!<%= dir.releases %>/<%= package.name %>/win32/package.nw/bin/win32",
	],
	release_assets_win64: [
		"<%= dir.releases %>/<%= package.name %>/win64/package.nw/bin/*",
		"!<%= dir.releases %>/<%= package.name %>/win64/package.nw/bin/win64",
	],
	release_assets_osx64: [
		"<%= dir.releases %>/<%= package.name %>/osx64/<%= package.name %>.app/Contents/Resources/app.nw/bin/*",
		"!<%= dir.releases %>/<%= package.name %>/osx64/<%= package.name %>.app/Contents/Resources/app.nw/bin/osx64",
	],
	release_assets_linux32: [
		"<%= dir.releases %>/<%= package.name %>/linux32/package.nw/bin/*",
		"!<%= dir.releases %>/<%= package.name %>/linux32/package.nw/bin/linux32",
	],
	release_assets_linux64: [
		"<%= dir.releases %>/<%= package.name %>/linux64/package.nw/bin/*",
		"!<%= dir.releases %>/<%= package.name %>/linux64/package.nw/bin/linux64",
	],

	installer_win32: [ "<%= dir.tmp_installer %>/win32installer/**" ],
	installer_win64: [ "<%= dir.tmp_installer %>/win64installer/**" ]
};
