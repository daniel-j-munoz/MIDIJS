import { bpm } from "./Actions/Play.js"

let gain = new Tone.Gain(0.100).toDestination()

let synth = new Tone.PolySynth(Tone.Synth, {
    oscillator: {
      type: 'triangle'
    },
    envelope: {
      attack: 0.01,
      decay: 0,
      sustain: 1,
      release: 0.05 // ~0.05 To avoid click
    }
}).connect(gain)

/**
 * 
 * @param {*} note 
 * @param {*} beats 
 */
export function playNote(note, beats) {
    let secondsPerBeat = 60 / bpm
    let seconds = beats * secondsPerBeat
    synth.triggerAttackRelease(note, seconds);
}
