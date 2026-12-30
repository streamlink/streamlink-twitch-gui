// not a real task, just a config that gets referenced in other tasks
// see the dist and shell task configs
module.exports = {
	linux64: {
		image: "ghcr.io/streamlink/appimage-buildenv-x86_64",
		digest: "sha256:0965ca694640f913a1f5c3abadfde9c1b5d88c852da9bed31dbdeb0758ebd4e9",
		input: "<%= dir.releases %>/<%= package.name %>/linux64",
		output: [
			"<%= dir.dist %>/<%= package.name %>-<%= version %>-linux-x86_64.AppImage",
			"<%= dir.dist %>/<%= package.name %>-<%= version %>-linux-x86_64.AppImage.zsync",
		],
	},
	linuxarm64: {
		image: "ghcr.io/streamlink/appimage-buildenv-aarch64",
		digest: "sha256:cf277280e95588e40f86b123e5774c071d7abc476a52522b08452dc52340fe08",
		input: "<%= dir.releases %>/<%= package.name %>/linuxarm64",
		output: [
			"<%= dir.dist %>/<%= package.name %>-<%= version %>-linux-aarch64.AppImage",
			"<%= dir.dist %>/<%= package.name %>-<%= version %>-linux-aarch64.AppImage.zsync",
		],
	},
};
