function getUsers(callback) {
  setTimeout(() => {
    const error = Math.random();
    if (error < 0.2) {
      return callback("Failed to fetch users", null);
    }

    const users = [
      { id: 1, name: "Ali" },
      { id: 2, name: "Fatima" }
    ];

    callback(null, users);
  }, 1500);
}



function getUserTasks(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        return reject(`Could not load tasks for user ${userId}`);
      }

      resolve([
        { id: 101, task: "Clean room", userId },
        { id: 102, task: "Pay bills", userId }
      ]);
    }, 1000);
  });
}


function processTask(task) {
  return new Promise((resolve, reject) => {
    console.log(`Processing: ${task.task}`);
    
    setTimeout(() => {
      if (Math.random() < 0.1) {
        return reject(`Failed to process task ${task.id}`);
      }

      resolve(`Task ${task.id} completed`);
    }, 800);
  });
}


getUsers(async (err, users) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log("Users loaded:", users);

  for (const user of users) {
    try {
      const tasks = await getUserTasks(user.id);
      console.log("Tasks loaded for:", user.name);

      for (const t of tasks) {
        try {
          const result = await processTask(t);
          console.log(result);
        } catch (err) {
          console.log("Task failed:", err);
        }
      }

    } catch (error) {
      console.log("Task fetch error:", error);
    }
  }
});


export { getUsers, getUserTasks, processTask };