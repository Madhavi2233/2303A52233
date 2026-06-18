const API_URL = "http://4.224.186.213/evaluation-service/notifications";

const TOKEN = "eyJhbGc101JIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXM10nsiZXhwIjoxNzQzNTc0MzQel CJpYXQ1OjE3NDM1NzQwNDQsImlzcyI6IkFmZm9yZG1lZCIsImp@a5I6ImQ5Y2JiNjk5LTZhMjctNDRh NS84ZDU5LThiMWJ1ZmE4MTZkYSIsInN1ViI6InJhbWtyaXNobmFAYWJjLmVkdSJ9LCJ1bWFpbCI6InJ hbWtyaXNobmFAYWJjLmVkdSIsIm5hbWU101JyYW@ga3Jpc2huYSIsInJvbGx0byI6ImFhMlJiIiwiYw NjZXNzQ29kZSI6InhnQXNOQyIsImNsaWVudElEIjoiZDIjYmI2OTktNmEyNyeeNGE1LThkNTktOGIXY mVmVTgxNmRhIiwiY2xpZW50U2VjcmV0IjoidFZKYWFhUkJTZVhjulh1TSJ9.YApD98gq0IN_0ww73Mf muUfK1m4hLTm7AICLDCLAzVg";

const weight = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

async function main() {
  try {
    const res = await fetch(API_URL, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    });

    if (!res.ok) {
      throw new Error(`Status Code: ${res.status}`);
    }

    const data = await res.json();
    const notifications = data.notifications || [];

    const top10 = notifications
      .map((n) => ({
        ...n,
        priorityScore:
          (weight[n.Type] || 0) * 10000000000000 +
          new Date(n.Timestamp).getTime(),
      }))
      .sort((a, b) => b.priorityScore - a.priorityScore)
      .slice(0, 10);

    console.log("\nStage 1 - Top 10 Priority Notifications\n");

    top10.forEach((n, index) => {
      console.log(`${index + 1}. ${n.Type} | ${n.Message} | ${n.Timestamp}`);
      console.log(`   ID: ${n.ID}`);
    });
  } catch (err) {
    console.log("Error:", err.message);
  }
}

main();