const brokerUrl = 'wss://broker.emqx.io:8084/mqtt';
const topicData = "/9829182917291729127/data";

const client = new MQTTClient(brokerUrl);

client.onConnect = () => {
    client.subscribe(topicData);
};

client.onMessage = (topic, message) => {
    console.log('Topic:', topic);
    console.log('Message:', message.toString());
    if (topic === topicData) {

        var dataJson = JSON.parse(message.toString());
        var gas = dataJson.gas;
        var suhu = dataJson.suhu;
        var kelembaban = dataJson.kelembaban;

        document.getElementById('gas').innerHTML = gas.toString();
        document.getElementById('suhu').innerHTML = suhu.toString();
        document.getElementById('kelembaban').innerHTML = kelembaban.toString();
    }
};


client.connect();
