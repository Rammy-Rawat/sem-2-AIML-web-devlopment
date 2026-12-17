const EventEmitter = require('events');

class Button extends EventEmitter {
    click() {
        this.emit('click', 'button was clicked');
    }
}

const myButton = new Button();

myButton.on('click', (message) => {
    console.log(message);
});

myButton.click();

