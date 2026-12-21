module.exports = [
	/*
	 * Upgrade script for version 2.2.1:
	 * Migrates legacy setCodingBitRate indices ('0', '1', '3', '5', '7', '11', '15')
	 * to actual kbps values ('16', '32', '64', '96', '128', '192', '256').
	 *
	 * In API 2.x, each option is wrapped as { isExpression, value }.
	 * Expressions are left untouched. The old indices and the new kbps values
	 * do not overlap, so running this on already-migrated actions is a no-op.
	 */
	function upgradeV2_2_1(context, props) {
		const updatedActions = []

		const bitrateMap = {
			0: '16',
			1: '32',
			3: '64',
			5: '96',
			7: '128',
			11: '192',
			15: '256',
		}

		for (const action of props.actions) {
			if (action.actionId !== 'setCodingBitRate') continue

			const bitrate = action.options?.bitrate
			if (!bitrate || bitrate.isExpression) continue

			const newValue = bitrateMap[bitrate.value]
			if (newValue) {
				action.options.bitrate = { isExpression: false, value: newValue }
				updatedActions.push(action)
			}
		}

		return {
			updatedConfig: null,
			updatedActions: updatedActions,
			updatedFeedbacks: [],
		}
	},
]
