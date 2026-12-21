module.exports = function( grunt ) {
	const platforms = require( "../common/platforms" );
	const { resolve: r } = require( "path" );

	function taskRun() {
		const done = this.async();
		const options = this.options(
			platforms.getNwBuildTarget( platforms.getPlatform() )
		);
		const srcDir = r( process.cwd(), this.data.src );

		grunt.log.ok( "Starting NW.js..." );

		import( "nw-builder" )
			.then( ({ default: nwbuild }) => nwbuild({ ...options, mode: "run", srcDir: srcDir }) )
			.then( done, grunt.fail.fatal );
	}

	grunt.task.registerMultiTask(
		"run",
		"Run the previously built NW.js application",
		taskRun
	);
};
