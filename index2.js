let id = 1;

let characterPromise = new Promise((resolve, reject) => {
    if (id === 0) {
        reject("ID 0 ola bilməz!");
    } else {
        fetch(`https://rickandmortyapi.com/api/character/${id}`)
            .then(res => res.json())
            .then(data => resolve(data))
            .catch(err => reject(err));
    }
});

characterPromise
    .then(data => console.log("Personaj:", data))
    .catch(err => console.error("Xəta:", err));