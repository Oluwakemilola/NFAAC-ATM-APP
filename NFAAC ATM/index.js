// Select DOM elements
const acctNumInput = document.querySelector("#acctNumInput");
const acctPinInput = document.querySelector("#acctPinInput");
const proceed = document.querySelector("#submit");
const atmForm = document.querySelector("form");
const dashBoard = document.querySelector("#dashBoard");
const welcome = document.querySelector("#welcomeMsg");

const withdrawalBtn = document.querySelector("#withdrawalBtn");
const WithdrawModal = document.querySelector("#WithdrawModal");
const withdrawAmount = document.querySelector("#withdrawAmount");
const balanceOutput = document.querySelector("#balanceOutput");
const confirmWithdraw = document.querySelector("#confirmWithdraw");
const closeWithdraw = document.querySelector("#closeWithdraw");
const withdrawMessage = document.querySelector("#withdrawMessage");

//const transferBtn = document.querySelector("#transferBtn");
const logoutBut = document.querySelector("#LogoutBtn");
const marquee = document.getElementsByTagName("marquee")

let currentAccount = null;

// Currency symbol function
function currency(name) {
  return name === "USD"
    ? "$"
    : name === "Naira"
    ? "#"
    : name === "kuwait"
    ? "k"
    : name === "GBP"
    ? "GBP"
    : "Unknown currency";
}

// Sample accounts
const accounts = [
  {
    firstName: "Blessing",
    lastName: "Ezieh",
    gender: "Female",
    accNum: 12345,
    accPin: 1111,
    accBal: 100000000,
    currency: "USD",
  },

  {
    firstName: "Ololade",
    lastName: "Samuel",
    gender: "Female",
    accNum: 73563433,
    accPin: 1323,
    accBal: 20000000,
    currency: "USD",
  },

  {
    firstName: "Visual",
    lastName: "Loom",
    gender: "Male",
    accNum: 6452376,
    accPin: 3453,
    accBal: 65000,
    pounds: "Pounds",
  },

  {
    firstName: "Isreal",
    lastName: "Ogbor",
    gender: "Male",
    accNum: 1111122222,
    accPin: 2025,
    accBal: 1000000000,
    currency: "USD",
  },

  {
    firstName: "David",
    lastName: "Williams",
    gender: "Female",
    accNum: 2342376,
    accPin: 1023,
    accBal: 1000000000,
    currency: "kuwait",
  },
];

// LOGIN FUNCTIONALITY
atmForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const enteredNum = Number(acctNumInput.value);
  const enteredPin = Number(acctPinInput.value);

  for (let account of accounts) {
    if (account.accNum === enteredNum && account.accPin === enteredPin) {
      currentAccount = account;

      const title = account.gender === "Male" ? "Mr." : "Ms.";
      const symbol = currency(account.currency);

      welcome.textContent = `Welcome ${title} ${
        account.firstName
      }. Your balance is: ${symbol}${account.accBal.toLocaleString()}`;

      atmForm.classList.add("hidden");
      dashBoard.classList.remove("hidden");
      return;
    }
  }

  // If no match found
//   welcome.textContent = "Invalid account number or PIN.";
alert("Invalid Pin")
  dashBoard.classList.remove("hidden");
});

// WITHDRAWAL MODAL OPEN
withdrawalBtn.addEventListener("click", () => {
  if (!currentAccount) return;

  WithdrawModal.classList.remove("hidden");

  const symbol = currency(currentAccount.currency);
  balanceOutput.textContent = `Your current balance is ${symbol}${currentAccount.accBal.toLocaleString()}`;

  withdrawAmount.value = "";
  withdrawMessage.textContent = "";
});

// CONFIRM WITHDRAWAL
confirmWithdraw.addEventListener("click", () => {
  const amount = Number(withdrawAmount.value);

  if (!amount || amount <= 0) {
    withdrawMessage.textContent = "❌ Please enter a valid amount.";
    return;
  }

  if (amount > currentAccount.accBal) {
    withdrawMessage.textContent = "❌ Insufficient balance.";
    return;
  }

  currentAccount.accBal -= amount;

  const symbol = currency(currentAccount.currency);
  withdrawMessage.textContent = `✅ Withdrawal successful! New balance is ${symbol}${currentAccount.accBal.toLocaleString()}`;

  const title = currentAccount.gender === "Male" ? "Mr." : "Ms.";
  welcome.textContent = `Welcome ${title} ${
    currentAccount.firstName}. Your balance is: ${symbol}${currentAccount.accBal.toLocaleString()}`;
});

// CLOSE WITHDRAWAL MODAL
closeWithdraw.addEventListener("click", () => {
  WithdrawModal.classList.add("hidden");
});

//Transfer Functionality
const transferBtn = document.querySelector("#transferBtn")
const transferModal = document.querySelector("#transferModal");
const transferAmount = document.querySelector("#transferAmount");
const recipientAcct = document.querySelector("#recipientAcct");
const transferBalance = document.querySelector("#transferBalance");
const transferMessage = document.querySelector("#transferMessage");
const confirmTransfer = document.querySelector("#confirmTransfer");
const closeTransfer = document.querySelector("#closeTransfer")

transferBtn.addEventListener("click", () => { 
 if (!currentAccount) return; 
transferModal.classList.remove("hidden")

  transferAmount.value = "";
  recipientAcct.value = "";
  transferMessage.textContent = "";

confirmTransfer.onclick = () => {
  const amount = Number(transferAmount.value);
  const recipientAccNum = Number(recipientAcct.value)
  const recipient = accounts.find((acc) => acc.accNum === recipientAccNum)


if (!recipient || (!amount) || amount <= 0)  {
   transferMessage.textContent = "Opps! account not found or Invalid Amount😕" ;
   return;
  }

if (amount > currentAccount.accBal) {
    transferMessage.textContent = " Insufficient balance.🤦‍♀️";
      return;
    }

 currentAccount.accBal -= amount;
  recipient.accBal += amount;

  const symbol = currency(currentAccount.currency);
  const title = currentAccount.gender === "Male" ? "Mr." : "Ms.";

  welcome.textContent = `Welcome ${title} ${currentAccount.firstName}. 
  Your balance is: ${symbol}${currentAccount.accBal.toLocaleString()}`;// To display the new balance
  transferMessage.textContent = `Hello, Your Transaction was successful 
  ${symbol}${amount.toLocaleString()} to ${recipient.firstName} ${recipient.lastName}`

}
})

closeTransfer.addEventListener("click", () => {
  transferModal.classList.add("hidden")
})





// LOGOUT FUNCTIONALITY
logoutBut.addEventListener("click", () => { alert("Thank you for Banking with us")
  currentAccount = null;
  atmForm.classList.remove("hidden");
  dashBoard.classList.add("hidden");
  acctNumInput.value = "";
  acctPinInput.value = "";
  welcome.textContent = "";
})
