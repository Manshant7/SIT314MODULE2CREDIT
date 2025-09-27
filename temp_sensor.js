const mqtt = require('mqtt');
const client = mqtt.connect('mqtt://broker.hivemq.com:1883');

setInterval(() => {
    const temp = Math.floor(Math.random() * 50); 
    const message = JSON.stringify({sensor:'temp', value:temp, location:'forest1', timestamp:Date.now()});
    client.publish('forest/sensors', message);
    console.log('Temp Sensor:', message);
}, 2000);
