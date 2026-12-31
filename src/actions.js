const COUNT = 16

const numbered = (id, label) => ({
	type: 'dropdown',
	id,
	label,
	default: '1',
	choices: Array.from({ length: COUNT }, (_, i) => ({ id: `${i + 1}`, label: `${label} ${i + 1}` })),
})
const INPUT = numbered('input', 'Input')
const OUTPUT = numbered('output', 'Output')
const PRESET = numbered('preset', 'Preset')
const NAME = { type: 'textinput', id: 'name', label: 'Name', default: '', useVariables: true }

export function getActions(instance) {
	const action = (name, options, command) => ({
		name,
		options,
		callback: ({ options }) => instance.device?.send(command(options)),
	})
	return {
		route: action('Route input to output', [INPUT, OUTPUT], ({ input, output }) => `r ${input} ${output}`),
		route_all: action('Route input to all outputs', [INPUT], ({ input }) => `s ${input}`),
		set_input_name: action('Set Input Name', [INPUT, NAME], ({ input, name }) => `#set_input_name ${input} ${name}`),
		set_output_name: action(
			'Set Output Name',
			[OUTPUT, NAME],
			({ output, name }) => `#set_output_name ${output} ${name}`,
		),
		preset_recall: action('Recall Preset', [PRESET], ({ preset }) => `#callpreset ${preset}`),
		preset_save: action('Save Preset', [PRESET], ({ preset }) => `#savepreset ${preset}`),
	}
}
