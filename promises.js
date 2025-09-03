function checkAge(age) {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      resolve("you are adult ");
    } else {
      reject("youe are underage");
    }
  });
}

// async/await 
async function Check() {
  try {
    let result = await checkAge(16);   
    console.log("Resolve:", result);
  } catch (error) {
    console.log("Reject:", error);
  }
}



Check();