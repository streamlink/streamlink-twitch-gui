function q( grunt, str ) {
	str = grunt.template.process( str );
	return `'${str.replace( /'/g, "'\"'\"'" )}'`;
}

module.exports = {
	permissions_osx64: {
		cwd: "<%= dir.releases %>/<%= package.name %>/osx64",
		command: "find . -type f -print0 | xargs -0 chmod -R g=u,o=u,g-w,o-w",
	},
	permissions_osxarm64: {
		cwd: "<%= dir.releases %>/<%= package.name %>/osxarm64",
		command: "find . -type f -print0 | xargs -0 chmod -R g=u,o=u,g-w,o-w",
	},
	permissions_linux64: {
		cwd: "<%= dir.releases %>/<%= package.name %>/linux64",
		command: "find . -type f -print0 | xargs -0 chmod -R g=u,o=u,g-w,o-w",
	},
	permissions_linuxarm64: {
		cwd: "<%= dir.releases %>/<%= package.name %>/linuxarm64",
		command: "find . -type f -print0 | xargs -0 chmod -R g=u,o=u,g-w,o-w",
	},

	archive_win64: {
		command() {
			return [
				"bash",
				q( this, "<%= dir.resources %>/archive/zip.sh" ),
				q( this, "<%= compress.win64.input %>" ),
				q( this, "<%= compress.win64.output %>" ),
				q( this, "<%= compress.win64.prefix %>" ),
			].join( " " );
		}
	},
	archive_osx64: {
		command() {
			return [
				"bash",
				q( this, "<%= dir.resources %>/archive/tar-gzip.sh" ),
				q( this, "<%= compress.osx64.input %>" ),
				q( this, "<%= compress.osx64.output %>" ),
				q( this, "<%= compress.osx64.prefix %>" ),
			].join( " " );
		}
	},
	archive_osxarm64: {
		command() {
			return [
				"bash",
				q( this, "<%= dir.resources %>/archive/tar-gzip.sh" ),
				q( this, "<%= compress.osxarm64.input %>" ),
				q( this, "<%= compress.osxarm64.output %>" ),
				q( this, "<%= compress.osxarm64.prefix %>" ),
			].join( " " );
		}
	},
	archive_linux64: {
		command() {
			return [
				"bash",
				q( this, "<%= dir.resources %>/archive/tar-gzip.sh" ),
				q( this, "<%= compress.linux64.input %>" ),
				q( this, "<%= compress.linux64.output %>" ),
				q( this, "<%= compress.linux64.prefix %>" ),
			].join( " " );
		}
	},
	archive_linuxarm64: {
		command() {
			return [
				"bash",
				q( this, "<%= dir.resources %>/archive/tar-gzip.sh" ),
				q( this, "<%= compress.linuxarm64.input %>" ),
				q( this, "<%= compress.linuxarm64.output %>" ),
				q( this, "<%= compress.linuxarm64.prefix %>" ),
			].join( " " );
		}
	},

	installer_win64: {
		command() {
			return [
				`mkdir -p ${q( this, "<%= dir.tmp_installer %>" )}`,
				`makensis -v3 ${q( this, "<%= dir.tmp_installer %>/win64installer/installer.nsi" )}`,
			].join( " && " );
		}
	},

	appimage_linux64: {
		command() {
			return [
				"bash",
				q( this, "<%= dir.resources %>/appimage/build.sh" ),
				q( this, "<%= package.name %>" ),
				q( this, "<%= version %>" ),
				q( this, "<%= appimage.linux64.image %>" ),
				q( this, "<%= appimage.linux64.digest %>" ),
				q( this, "<%= appimage.linux64.input %>" ),
				q( this, "<%= appimage.linux64.output %>" ),
				"<%= appimage.linux64.dependencies.map(d=>`'${d}'`).join(' ') %>",
			].join( " " );
		}
	},
	appimage_linuxarm64: {
		command() {
			return [
				"bash",
				q( this, "<%= dir.resources %>/appimage/build.sh" ),
				q( this, "<%= package.name %>" ),
				q( this, "<%= version %>" ),
				q( this, "<%= appimage.linuxarm64.image %>" ),
				q( this, "<%= appimage.linuxarm64.digest %>" ),
				q( this, "<%= appimage.linuxarm64.input %>" ),
				q( this, "<%= appimage.linuxarm64.output %>" ),
				"<%= appimage.linuxarm64.dependencies.map(d=>`'${d}'`).join(' ') %>",
			].join( " " );
		}
	},

	appimage_dependencies_linux64: {
		command() {
			return [
				"bash",
				q( this, "<%= dir.resources %>/appimage/get-dependencies.sh" ),
				q( this, "<%= appimage.linux64.image %>" ),
				q( this, "<%= appimage.linux64.digest %>" ),
				q( this, "<%= appimage.linux64.input %>" ),
			].join( " " );
		}
	},
	appimage_dependencies_linuxarm64: {
		command() {
			return [
				"bash",
				q( this, "<%= dir.resources %>/appimage/get-dependencies.sh" ),
				q( this, "<%= appimage.linuxarm64.image %>" ),
				q( this, "<%= appimage.linuxarm64.digest %>" ),
				q( this, "<%= appimage.linuxarm64.input %>" ),
			].join( " " );
		}
	}
};
