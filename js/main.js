let locationn = document.querySelector('.location');

let inputSearch = document.querySelector('.input_search');
let myCase = document.querySelector('.my_case');
let myNumber = document.querySelector('.number');
let myIcon = document.querySelector('.fs_img');
let mySpan1 = document.querySelector('.span1');
let mySpan2 = document.querySelector('.span2');
let mySpan3 = document.querySelector('.span3');
let span_4 = document.querySelector('.span_4');
let span_6 = document.querySelector('.span_6');
let span_5 = document.querySelector('.span_5');
let span_7 = document.querySelector('.span_7');
let case_3 = document.querySelector('.case_3');
let case_2 = document.querySelector('.case_2')
let ico_2 = document.querySelector('.ico_2');
let ico_3 = document.querySelector('.ico_3');
let my_Icons = [ico_2, ico_3]
let myTemp = [span_4, span_6];
let mySmallTemp = [span_5, span_7];
let my_Cases = [case_2, case_3];
let mon_1 = document.querySelector('.m1');
let d_1 = document.querySelector('.d1');
let y1 = document.querySelector('.y1');
let d_2 = document.querySelector('.d2');
let d_3 = document.querySelector('.d3');
let days = [d_2, d_3];















var allInfo = {};



inputSearch.addEventListener("keyup", function () {



    var req = new XMLHttpRequest();
    if (inputSearch.value.length >= 3) {

        req.open('GET', `https://api.weatherapi.com/v1/forecast.json?key=d80258bebb9b46c6ba4120349231108&q=${inputSearch.value}&days=3&aqi=no&alerts=no`);

        req.send();

        req.addEventListener('readystatechange', function () {

            // readyState
            if (req.readyState == 4 && req.status == 200) {
                allInfo = JSON.parse(req.response);

                searchCountry(allInfo)
                console.log(allInfo);


            }
        });
    }
})
// ================



// ==================

function searchCountry(myCountry) {

    let date = new Date();
    d_1.innerHTML = date.toLocaleDateString("en-us", { weekday: "long" });
    mon_1.innerHTML = date.toLocaleDateString("en-us", { month: "long" });
    y1.innerHTML = date.getDate();


  
    locationn.innerHTML = myCountry.location.name;
    myCase.innerHTML = myCountry.current.condition.text;
    myNumber.innerHTML = myCountry.current.temp_c;
    myIcon.setAttribute('src', `https:${myCountry.current.condition.icon}`);
    mySpan1.innerHTML = myCountry.current.humidity;
    mySpan2.innerHTML = myCountry.current.wind_kph;
    mySpan3.innerHTML = myCountry.current.wind_dir;
    nextDay(myCountry.forecast.forecastday)
    getDay(myCountry);
  

}




//===========================================

function nextDay(myCountry) {

    for (let i = 0; i < 2; i++) {
        myTemp[i].innerHTML = myCountry[i + 1].day.maxtemp_c;
        mySmallTemp[i].innerHTML = myCountry[i + 1].day.mintemp_c;
        my_Cases[i].innerHTML = myCountry[i + 1].day.condition.text;
        my_Icons[i].setAttribute('src', `https:${myCountry[i + 1].day.condition.icon}`);



    }

}
function getDay(myCountry) {

    for (let i = 0; i < 2; i++) {


        let date = new Date(`${myCountry.forecast.forecastday[i + 1].date}`);
        days[i].innerHTML = date.toLocaleDateString("en-us", { weekday: "long" });
        console.log(date.toLocaleDateString("en-us", { weekday: "long" }));
    }


}







