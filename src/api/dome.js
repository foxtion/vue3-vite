import request from "../utils/request";

export function getRandomUser(){
    return request ({
        url:'http://127.0.0.1:5000/',
        method:'post',
    })
}
