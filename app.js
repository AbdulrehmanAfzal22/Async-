import { getUsers, getUserTasks, processTask } from "./api.js";


getUsers(async (err, users) => {
  console.log(" Loading users...");


  if (err) {
    console.log(" Failed to load users");
    console.log(err);
    return;
  }

  console.log(" Users Loaded:", users);

 
  async function loadTasksForUsers(users) {
    for (const user of users) {
      console.log(`\n Loading tasks for: ${user.name}`);

      let tasks = [];

      try {
        tasks = await getUserTasks(user.id);
        console.log(` Tasks for ${user.name} loaded`);
      } catch (error) {
        console.log(error);
        continue; 
      }

   
      console.log(`\n Sequential Processing for ${user.name}:`);

      for (const task of tasks) {
        try {
          const result = await processTask(task);
          console.log(result);
        } catch (err) {
          console.log(err);
        }
      }


      console.log(`\n Parallel Processing for ${user.name}:`);

      const parallelPromises = tasks.map(t =>
        processTask(t).catch(err => err)
      );

      const parallelResults = await Promise.all(parallelPromises);

      parallelResults.forEach(res => console.log(res));
    }
  }


  loadTasksForUsers(users);
});