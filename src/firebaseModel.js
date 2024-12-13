import { set, ref } from "firebase/database";
import { db } from "./firebaseConfig";

const PATH = "users/";

function testWriteToDatabase(email) {
  let user_id = email.replace(/\./g, "_")

	set(ref(db, PATH + user_id), {
		email: email,
	})
		.then(() => {
			console.log("DATA ADDED SUCCESSFULLY");
		})
		.catch(() => {
			console.log("COULD NOT ADD DATA");
		});
}

export { testWriteToDatabase };
