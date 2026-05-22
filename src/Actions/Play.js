import Note from "../GUI/Note.js";
import Grid from "../GUI/Grid.js";
import Rectangle from "../GUI/Rectangle.js";
import { playNote } from "../Audio.js";

let startTime = 0
let running = false
let elapsedTime = 0
let timeseries = [] // note(s) at eaach timestep
export let bpm = 100 // Beats per minute

document.addEventListener('keydown', function(event) {
    if (event.key === ' '){
        if (!running) {
            play()
        } else {
            running = false
        }
    }
});


let column = -1
function updateStopwatch() {
    if (running) {
        elapsedTime = (performance.now() - startTime) / 1000; // Convert to seconds
        let time = elapsedTime
        let stepsPerMinute = bpm * Grid.timesteps // Timesteps per 60s
        let secondsPerStep = 60 / stepsPerMinute

        // Playhead
        let position = (time * Grid.size.x) / secondsPerStep
        let jerry = Rectangle.objects[Rectangle.objects.length - 1]
        jerry.color = 'white'
        jerry.v1.x = position
        jerry.v2 = jerry.v1.plus(jerry.size)
        jerry.draw()

        if(column !== (Math.floor(time / secondsPerStep))){
            // Notes at timestep
            column = Math.floor(time / secondsPerStep)
            if(timeseries[column] instanceof Array){
                for(let i = 0; i < timeseries[column].length; i++){
                    let note = timeseries[column][i]
                    playNote(note.note(), note.beats)
                }
            }

            // Loop by bar
            let note = timeseries[timeseries.length - 1][0]
            let lastColumn = note.column + note.columns(0) - 1
            let endingBar = Math.ceil(lastColumn / (Grid.timesteps * Grid.BEATS_PER_BAR))
            endingBar = endingBar * (Grid.BEATS_PER_BAR * Grid.timesteps) // Convert to time steps
            if(column === endingBar){
                running = false
                play()
            } 

        }
    }
    requestAnimationFrame(updateStopwatch); // Keep updating
}

requestAnimationFrame(updateStopwatch) // Start the animation loop

function play() {
    // Reset Timeseries 
    for(let i = 0; i < timeseries.length; i++){
        console.log('reset time series')
        timeseries[i] = []
    }
    // Note Sequence
    for(let i = 0; i < Note.objects.length; i++){
        if(!(timeseries[Note.objects[i].column] instanceof Array)){
            timeseries[Note.objects[i].column] = []
        }
        timeseries[Note.objects[i].column].push(Note.objects[i])
    }
    startTime = performance.now(); // Start time
    running = true; // Set running to true
}