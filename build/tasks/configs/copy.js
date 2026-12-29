module.exports = {
	scripts_linux64: {
		options: { mode: 0o755 },
		expand : true,
		flatten: true,
		src    : "<%= dir.resources %>/linux/*.sh",
		dest   : "<%= dir.releases %>/<%= package.name %>/linux64/"
	},
	scripts_linuxarm64: {
		options: { mode: 0o755 },
		expand : true,
		flatten: true,
		src    : "<%= dir.resources %>/linux/*.sh",
		dest   : "<%= dir.releases %>/<%= package.name %>/linuxarm64/"
	},

	icons_linux64: {
		expand : true,
		flatten: true,
		src    : "<%= dir.resources %>/icons/*.png",
		dest   : "<%= dir.releases %>/<%= package.name %>/linux64/icons/"
	},
	icons_linuxarm64: {
		expand : true,
		flatten: true,
		src    : "<%= dir.resources %>/icons/*.png",
		dest   : "<%= dir.releases %>/<%= package.name %>/linuxarm64/icons/"
	},

	assets_linux64: {
		expand : true,
		flatten: true,
		src    : "<%= dir.resources %>/linux/*.!(sh)",
		dest   : "<%= dir.releases %>/<%= package.name %>/linux64/"
	},
	assets_linuxarm64: {
		expand : true,
		flatten: true,
		src    : "<%= dir.resources %>/linux/*.!(sh)",
		dest   : "<%= dir.releases %>/<%= package.name %>/linuxarm64/"
	}
};
