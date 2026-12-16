module.exports = [
	/*
	 * Upgrade script for version 2.2.1:
	 * Migrates legacy setCodingBitRate indices ('0', '1', '3', '5', '7', '11', '15')
	 * to actual kbps values ('16', '32', '64', '96', '128', '192', '256').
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
			0: '16',
			1: '32',
			3: '64',
			5: '96',
			7: '128',
			11: '192',
			15: '256',
		}

		for (const action of props.actions) {
			if (action.actionId === 'setCodingBitRate') {
				if (action.options && action.options.bitrate !== undefined) {
					const oldVal = action.options.bitrate
					if (bitrateMap[oldVal]) {
						action.options.bitrate = bitrateMap[oldVal]
						updatedActions.push(action)
					}
				}
			}
		}

		return {
			updatedConfig: null,
			updatedActions: updatedActions,
			updatedFeedbacks: [],
		}
	},
]
