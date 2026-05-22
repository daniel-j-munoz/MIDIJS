import Note from "../GUI/Note.js";
import Grid from "../GUI/Grid.js";

document.addEventListener('keydown', function(event) {
    if (event.key === 'p') {

        console.log("Measured in beats")
        console.log("[note, length, start]")
        for(let i = 0; i < Note.objects.length; i++){
            let note = Note.objects[i].note()
            let length = Note.objects[i].beats
            let start = 1 + Note.objects[i].column / Grid.timesteps

            console.log(
                "[" + 
                note + ", " + 
                length + ", " + 
                start +
                "]"
            )
        }
    } else if(event.key === 'n'){
        // Perform neural network...
        
    }
});