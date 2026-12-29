// not a real task, just a config that gets referenced in other tasks
// see the dist and shell task configs
module.exports = {
	linux64: {
		image: "ghcr.io/streamlink/appimage-buildenv-x86_64",
		digest: "sha256:ef8a305ec5b35258c3025ac029693dd3e6a822f4983354eb8c2243e48d1ebc2e",
		input: "<%= dir.releases %>/<%= package.name %>/linux64",
		output: "<%= dir.dist %>/<%= package.name %>-<%= version %>-x86_64.AppImage",
		dependencies: [
			"0:libatomic-4.8.5-44.el7.x86_64=/usr/lib64/libatomic.so.1"
		]
	},
	linuxarm64: {
		image: "ghcr.io/streamlink/appimage-buildenv-aarch64",
		digest: "sha256:ef8a305ec5b35258c3025ac029693dd3e6a822f4983354eb8c2243e48d1ebc2e",
		input: "<%= dir.releases %>/<%= package.name %>/linuxarm64",
		output: "<%= dir.dist %>/<%= package.name %>-<%= version %>-aarch64.AppImage",
		dependencies: [
			"0:libatomic-4.8.5-44.el7.x86_64=/usr/lib64/libatomic.so.1"
		]
	}
};
