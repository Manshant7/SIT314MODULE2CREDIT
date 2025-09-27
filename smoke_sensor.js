const mqtt = require('mqtt');
const client = mqtt.connect('mqtt://broker.hivemq.com:1883');

setInterval(() => {
    const smoke = Math.floor(Math.random() * 100); 
    const message = JSON.stringify({sensor:'smoke', value:smoke, location:'forest1', timestamp:Date.now()});
    client.publish('forest/sensors', message);
    console.log('Smoke Sensor:', message);
}, 2000);
