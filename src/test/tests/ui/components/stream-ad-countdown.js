import { module, test } from "qunit";
import { setupRenderingTest } from "ember-qunit";
import { buildResolver } from "test-utils";
import { render, clearRender } from "@ember/test-helpers";
import hbs from "htmlbars-inline-precompile";
import sinon from "sinon";

import StreamAdCountdownComponent from "ui/components/stream/stream-ad-countdown/component";


module( "ui/components/stream-ad-countdown", function( hooks ) {
	setupRenderingTest( hooks, {
		resolver: buildResolver({
			StreamAdCountdownComponent
		})
	});

	hooks.beforeEach(function() {
		this.fakeTimer = sinon.useFakeTimers({
			toFake: [ "Date", "setTimeout", "clearTimeout" ],
			global: window
		});
	});
	hooks.afterEach(function() {
		this.fakeTimer.restore();
	});


	test( "Renders the regular title without an active deadline", async function( assert ) {
		this.set( "deadline", null );

		await render( hbs`
			{{#stream-ad-countdown deadline=deadline as |seconds|}}
				{{#if seconds}}Ad break ({{seconds}}){{else}}Watching{{/if}}
			{{/stream-ad-countdown}}
		` );

		assert.strictEqual( this.element.textContent.trim(), "Watching" );
		assert.strictEqual( this.fakeTimer.countTimers(), 0, "Does not schedule a timer" );
	});

	test( "Renders the regular title for an expired deadline", async function( assert ) {
		this.set( "deadline", new Date() );

		await render( hbs`
			{{#stream-ad-countdown deadline=deadline as |seconds|}}
				{{#if seconds}}Ad break ({{seconds}}){{else}}Watching{{/if}}
			{{/stream-ad-countdown}}
		` );

		assert.strictEqual( this.element.textContent.trim(), "Watching" );
		assert.strictEqual( this.fakeTimer.countTimers(), 0, "Does not schedule a timer" );
	});

	test( "Updates the countdown and cancels its timer on destruction", async function( assert ) {
		this.set( "deadline", new Date( Date.now() + 3000 ) );
		const timersBeforeRender = this.fakeTimer.countTimers();

		await render( hbs`
			{{#stream-ad-countdown deadline=deadline as |seconds|}}
				{{#if seconds}}Ad break ({{seconds}}){{else}}Watching{{/if}}
			{{/stream-ad-countdown}}
		` );

		assert.strictEqual(
			this.element.textContent.trim(),
			"Ad break (3)",
			"Renders three seconds"
		);
		assert.strictEqual(
			this.fakeTimer.countTimers(),
			timersBeforeRender + 1,
			"Schedules the next update"
		);

		this.fakeTimer.tick( 1000 );
		assert.strictEqual(
			this.element.textContent.trim(),
			"Ad break (2)",
			"Updates after one second"
		);
		assert.strictEqual(
			this.fakeTimer.countTimers(),
			timersBeforeRender + 1,
			"Schedules the next update"
		);

		await clearRender();
		assert.strictEqual(
			this.fakeTimer.countTimers(),
			timersBeforeRender,
			"Cancels the pending update on destruction"
		);
	});
});
