import Grid from "./GUI/Grid.js";
import Note from "./GUI/Note.js";

/**
 * 
 * Get Midi in various formats. 
 * Example as stacks, linear etc
 * 
 * also define wheter you want to include a particular feature
 * e.g. duration=true, column=true, row=false
 */
export async function import_midi(midiFile) {
    const response = await fetch(midiFile);
    const midiData = await response.arrayBuffer();
    const midi = new Midi(midiData);
    let bpm = midi.header.tempos[0].bpm; // Assuming there's at least one tempo
    bpm = Math.ceil(bpm)

    midi.tracks.forEach(track => {
        track.notes.forEach(note => {

            // Calculate
            let secondsPerStep = 60 / (bpm * Grid.timesteps)
            let row = Grid.rows - note.midi
            let column = Math.floor(note.time / secondsPerStep)
            let duration = note.duration / (Grid.timesteps * secondsPerStep) // Might be wrong

            // Note
            if(row >= 0 && row < Grid.rows && column < Grid.columns){
                new Note(row, column, duration).toggle_ghost().draw()
            } else {
                console.log("Invalid Note")
            }

        });
    });
}

/**
 * Returns an array of notes represented by arrays of [row, column, duration]
 * @param {*} midiFile 
 * @returns 
 */
export async function get_midi(midiFile) {
    const response = await fetch(midiFile);
    const midiData = await response.arrayBuffer();
    const midi = new Midi(midiData);
    let bpm = midi.header.tempos[0].bpm; // Assuming there's at least one tempo
    bpm = Math.ceil(bpm)

    let output = []

    midi.tracks.forEach(track => {
        track.notes.forEach(note => {

            let secondsPerStep = 60 / (bpm * Grid.timesteps);
            let column = Math.floor(note.time / secondsPerStep);
            let row = Grid.rows - note.midi
            let duration = note.duration / (Grid.timesteps * secondsPerStep);


            // Note
            if(row >= 0 && row < Grid.rows && column < Grid.columns){
                output.push([column, row, duration])
            } else {
                console.log("Invalid Note")
            }
        });
    });

    return output
}

/**
 * /**
 * Returns an array of notes
 * Notes that are played simultaenously are returned 
 * as a stack w/ in their corresponding column
 * Excluding empty space
 * 
 * Stores "row" by default
 *
 * @param {*} file 
 * @param {*} feature_type "column", "row", or "duration"
 * @returns 
 */
export async function get_midi_stacks(file, feature_type="row"){
    let midi_data = await get_midi(file)

    // Feature 
    let feature_index
    switch(feature_type){
        case "column":
            feature_index = 0
            break
        case "row":
            feature_index = 1
            break
        case "duration":
            feature_index = 2
            break
    }

    let array = [];
    for (let note of midi_data) {
        let column = note[0];
        let feature = note[feature_index];

        if (!array[column]) {
            array[column] = [];
        }
        array[column].push(feature);
    }

    return array.filter(column => column !== undefined);
}