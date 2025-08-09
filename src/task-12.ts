
type Status = (item: string) => void;


function sendDoneStatus(callback: Status) {
    callback("done");

}

sendDoneStatus(Hello);


function Hello() {
    console.log('Hello friend');

}