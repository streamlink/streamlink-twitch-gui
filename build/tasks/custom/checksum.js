const { basename } = require( "path" );
module.exports = function( grunt ) {
	const hash = require( "../common/hash" );
	const { options: distOptions } = require( "../configs/dist" );
	const { writeFile, stat } = require( "fs/promises" );
	const { resolve: r, basename } = require( "path" );

	const { hasOwnProperty } = {};

	function taskChecksum() {
		const done = this.async();
		const { algorithm, encoding, dest } = this.options();
		const targets = this.args;
		const checksumFile = r( dest );

		const promises = targets
			.reduce( ( arr, target ) => {
				if (
					   !hasOwnProperty.call( distOptions, target )
					|| !hasOwnProperty.call( distOptions[ target ], "checksum" )
				) {
					grunt.fail.fatal( `Invalid dist task parameter: ${target}` );
				}

				const res = grunt.config.process( distOptions[ target ].checksum );
				if ( Array.isArray( res ) ) {
					arr.push( ...res );
				} else {
					arr.push( res );
				}

				return arr;
			}, [] )
			.sort()
			.map( file => stat( file )
				.then( () => hash( file, algorithm, encoding ) )
				.then( hash => ({
					file: basename( file ),
					hash
				}) )
				.catch( () => false )
			);

		Promise.all( promises )
			.then( list => list
				.filter( Boolean )
				.map( item => `${item.hash}  ${item.file}` )
				.join( "\n" )
			)
			.then( async checksums => {
				await writeFile( checksumFile, `${checksums}\n` );
				grunt.log.ok( `Checksums written to ${checksumFile}` );
				grunt.log.writeln( checksums );
			})
			.then( done, grunt.fail.fatal );
	}

	grunt.registerTask(
		"checksum",
		"Create a list of checksums.",
		taskChecksum
	);
};
