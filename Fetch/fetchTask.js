
// ---------------------------without asyn function (promise chaining)-----------------

// const url = 'https://imdb-top-100-movies.p.rapidapi.com/';
// const options = {
// 	method: 'GET',
// 	headers: {
// 		'x-rapidapi-key': 'b435a91c93msh8e0fdb56239951ap1d9798jsn4fbe156fd093',
// 		'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com'
// 	}
// };

// fetch(url,options)
//     .then((res)=>{
//         return res.json();
//     })
//     .then((jsData)=>{
//         jsData.forEach((movie) => {
//             console.log("Title: ",movie.title);
//             console.log("Genre: ",movie.genre);
//             console.log("Rating: ",movie.rating);
//             console.log("---------------------------")
//         });
//     })


// ---------------------------with asyn function-----------------

const url = 'https://imdb-top-100-movies.p.rapidapi.com/';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'b435a91c93msh8e0fdb56239951ap1d9798jsn4fbe156fd093',
		'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com'
	}
};

async function handleFetch(){
    try{
        let res=await fetch(url,options);
        let data=await res.json();
        // data.forEach((movie) => {
        //     console.log("Title: ",movie.title);
        //     console.log("Genre: ",movie.genre);
        //     console.log("Rating: ",movie.rating);
        //     console.log("---------------------------")
        // });
        data.forEach((movie)=>{
            document.getElementById("output").innerHTML += `
                <div class="movie-card">
                    <img src="${movie.image}" alt="${movie.title}">
                    <h3>${movie.title}</h3>
                    <p><strong>Genre:</strong> ${movie.genre}</p>
                    <p class="rating">⭐ ${movie.rating}</p>
                </div>
            `
        })
    }
    catch(err){
        console.log("Promise is rejected...")
    }
}
handleFetch();
