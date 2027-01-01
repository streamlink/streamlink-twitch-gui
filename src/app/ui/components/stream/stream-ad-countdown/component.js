import Component from "@ember/component";
import { set, computed } from "@ember/object";
import { run } from "@ember/runloop";
import layout from "./template.hbs";


export default Component.extend({
	layout,
	tagName: "",

	deadline: null,
	now: null,
	timer: null,

	seconds: computed( "deadline", "now", function() {
		const { deadline } = this;
		if ( !deadline ) { return 0; }

		const now = this.now || Date.now();
		const seconds = Math.ceil( ( deadline.getTime() - now ) / 1000 );

		return Math.max( 0, seconds );
	}),

	willDestroy() {
		this.clearTimer();
		this._super( ...arguments );
	},

	didReceiveAttrs() {
		this._super( ...arguments );
		this.refresh();
	},

	refresh() {
		this.clearTimer();
		set( this, "now", Date.now() );

		if ( this.seconds ) {
			this.timer = setTimeout( () => run( () => this.refresh() ), 1000 );
		}
	},

	clearTimer() {
		const { timer } = this;
		if ( timer ) {
			clearTimeout( timer );
			this.timer = null;
		}
	}
});
