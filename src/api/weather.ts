export async function fetchWeather(city:string):Promise<{city:string; temperature:number}>{
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                city,
                temperature:Math.floor(Math.random() * 30) + 10 //maksimal 40, minimum 10
            });
        }, 1000) //1 detik
    });
}

// function weather (city:any){
//     return ({
//         city,
//         temperature : Math.floor(Math.random() * 30) + 10
//     })
// }