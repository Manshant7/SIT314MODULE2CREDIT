const mqtt = require('mqtt');
const client = mqtt.connect('mqtt://broker.hivemq.com:1883');

setInterval(() => {
    const heat = Math.floor(Math.random() * 100); 
    const message = JSON.stringify({sensor:'heat', value:heat, location:'forest1', timestamp:Date.now()});
    client.publish('forest/sensors', message);
    console.log('Heat Sensor:', message);
}, 2000);
