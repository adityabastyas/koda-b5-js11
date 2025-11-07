//Gunakan sintaks chaining then-catch DAN async-await untuk membuat progam dengan ketentuan
//tampilkan nama "John" setelah 1500ms
//tampilkan nama "Ed" setelah 2000ms
//tampilkan nama "Jane" setelah 500ms

const john = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('John');
    }, 1500);
  });
};

const ed = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Ed');
    }, 2000);
  });
};

const jane = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Jane');
    });
  });
};

john()
  .then((res) => {
    console.log(res);
    return ed();
  })
  .then((res) => {
    console.log(res);
    return jane();
  })
  .then((res) => {
    console.log(res);
  })
  .catch((error) => {
    console.log(error);
  });

async function panggilNama() {
  try {
    let result = await john();
    console.log(result);
    result = await ed();
    console.log(result);
    result = await jane();
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}
panggilNama();
