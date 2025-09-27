const mqtt = require('mqtt');
const client = mqtt.connect('mqtt://broker.hivemq.com:1883');

setInterval(() => {
    const fire = Math.floor(Math.random() * 2);
    const message = JSON.stringify({sensor:'fire', value:fire, location:'forest1', timestamp:Date.now()});
    client.publish('forest/sensors', message);
    console.log('Fire Sensor:', message);
}, 2000);
