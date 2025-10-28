const bankName = "My bank INC"

customerAccounts = [{accountId:"1001", accountHolder:"Agwuncha patrick", balance:500.00, type:"saving"},
                    {accountId:"2002", accountHolder:"Agwuncha jane", balance:60000, type:"checking"}
];

function sufficient(){
    const id = customerAccounts.find(acc=>acc.accountId===accountId);
    console.log(id);
    if(accountId>=10000){
       console.log("available");
   }
};

function findAccount(accountId) {
 
  return customerAccounts.find((acc) => acc.accountId === accountId) || null;
}


function checkBalance(accountId) {
 
  const acc = findAccount(accountId);

  if (!acc) {
   
    console.log(`Account ${accountId} not found.`);
    return null;
  }

  
  console.log(`Account ${acc.accountId} (${acc.accountHolder}) - Balance: $${acc.balance.toFixed(2)}`);
  return acc.balance;
}


function deposit(accountId, amount) {
  const acc = findAccount(accountId);

  if (!acc) {
    console.log(`Deposit failed: Account ${accountId} not found.`);
    return false; 
  }

 
  if (typeof amount !== 'number' || amount <= 0) {
    console.log('Deposit failed: Amount must be a positive number.');
    return false;
  }

  
  acc.balance += amount;

 
  console.log(`Deposit successful: $${amount.toFixed(2)} deposited to account ${acc.accountId}.`);

  
  console.log(`Bank: ${BANK_NAME}`);

  return true; 
}


function withdraw(accountId, amount) {
  const acc = findAccount(accountId);

  if (!acc) {
    console.log(`Withdrawal failed: Account ${accountId} not found.`);
    return false;
  }

  if (typeof amount !== 'number' || amount <= 0) {
    console.log('Withdrawal failed: Amount must be a positive number.');
    return false;
  }

  
  const FEE_RATE = 0.01; 

  
  const fee = amount * FEE_RATE;
  const totalDebit = amount + fee;

  
  console.log(`Withdrawal requested: $${amount.toFixed(2)} (fee $${fee.toFixed(2)} at rate ${FEE_RATE})`);

  
  if (totalDebit > acc.balance) {
    
    console.log(`Withdrawal failed: Insufficient funds. Available balance $${acc.balance.toFixed(2)}, required $${totalDebit.toFixed(2)}.`);
    return false;
  }

  
  acc.balance -= totalDebit;

  
  console.log(`Withdrawal successful: $${amount.toFixed(2)} withdrawn from account ${acc.accountId}. Fee charged: $${fee.toFixed(2)}.`);
  console.log(`New balance: $${acc.balance.toFixed(2)}`);
  return true;
};