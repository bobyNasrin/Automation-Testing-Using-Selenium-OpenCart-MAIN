//Automation testing on OpenCart
import{By,Key,Builder,Browser}from "selenium-webdriver";
//random email generator function
function generateRealisticEmail(firstName, lastName) {
    const randomNum = Math.floor(Math.random() * 1000); // random number
    const username = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${randomNum}`;
    const domain = 'example.com';
    return `${username}@${domain}`;
}

async function test(){
const driver=await new Builder().forBrowser(Browser.CHROME).build();
await driver.manage().window().maximize();
await driver.get("https://awesomeqa.com/ui/index.php?route=common/home");
await driver.sleep(2000);
await driver.findElement(By.xpath("//span[text()='My Account']")).click();
await driver.sleep(2000);
await driver.findElement(By.xpath("//a[text()='Register']")).click();
await driver.sleep(2000);

await driver.findElement(By.xpath("//input[@name='firstname']")).sendKeys("Boby Nasrin");
await driver.findElement(By.xpath("//input[@name='lastname']")).sendKeys("Sultana");
// Use dynamic random email here
const firstName = "Boby";
const lastName = "Nasrin";
const randomEmail = generateRealisticEmail(firstName, lastName);
await driver.findElement(By.xpath("//input[@name='email']")).sendKeys(randomEmail);
//await driver.findElement(By.xpath("//input[@name='email']")).sendKeys("bo2548626@gmail.com");
await driver.findElement(By.xpath("//input[@name='telephone']")).sendKeys("01577065613");
await driver.findElement(By.xpath("//input[@name='password']")).sendKeys("Boby@1234");
await driver.findElement(By.xpath("//input[@name='confirm']")).sendKeys("Boby@1234");
await driver.findElement(By.xpath("//input[@name='agree']")).click();
await driver.findElement(By.xpath("//input[@value='Continue']")).click();

// Wait for success page
await driver.wait(
async () => {
const title = await driver.getTitle();
return title.includes("Your Account Has Been Created!");
 });

// Verify Success Page
const expectedSuccessText = "Your Account Has Been Created!";
const actualSuccessText = await driver.findElement(By.xpath("//h1")).getText();

console.log("Expected Result: " + expectedSuccessText);
console.log("Actual Result: " + actualSuccessText);

if (actualSuccessText.includes(expectedSuccessText)) {
     console.log("Test Result: Registration Success Page Verified\n");
 } else {
     console.log("Test Result: Registration Failed (Text Not Matched)\n");
        }

//click continue on success page
await driver.findElement(By.xpath("//a[text()='Continue']")).click();
//macbook order
await driver.findElement(By.xpath("//input[@class='form-control input-lg']")).click();
await driver.findElement(By.xpath("//input[@class='form-control input-lg']")).sendKeys("macbook", Key.ENTER);
await driver.sleep(2000);
    //select macbook air from the results
await driver.findElement(By.xpath("//a[text()='MacBook Air']")).click();
//select add to cart
await driver.sleep(2000);
await driver.findElement(By.xpath("//button[text()='Add to Cart']")).click();
//totalling the items in the cart
await driver.sleep(2000);
await driver.findElement(By.xpath("//span[@id='cart-total']")).click();
//view checkout
await driver.sleep(2000);
await driver.findElement(By.xpath("//i[@class='fa fa-share']")).click();
//await driver.sleep(2000);
//await driver.findElement(By.xpath("//a[text()='Checkout']")).click();
//select billing details
await driver.sleep(2000);
//await driver.findElement(By.xpath("//a[@class='accordion-toggle collapsed']")).click();
await driver.findElement(By.xpath("//input[@name='firstname']")).sendKeys("Boby Nasrin");
await driver.findElement(By.xpath("//input[@name='lastname']")).sendKeys("Sultana");
await driver.findElement(By.xpath("//input[@name='company']")).sendKeys("xyz");
await driver.findElement(By.xpath("//input[@name='address_1']")).sendKeys("Dhaka Cantonment");
await driver.findElement(By.xpath("//input[@name='city']")).sendKeys("Dhaka");
await driver.findElement(By.xpath("//input[@name='postcode']")).sendKeys("1206");
// select Bangladesh
await driver.findElement(By.xpath("//select[@name='country_id']/option[text()='Bangladesh']")).click();
await driver.sleep(2000);
await driver.findElement(By.xpath("//select[@name='zone_id']")).sendKeys("Dhaka");
await driver.findElement(By.xpath("//input[@id='button-payment-address']")).click();

//continue to shipping method
await driver.sleep(2000);
await driver.findElement(By.id("button-shipping-address")).click();
//shipping method
await driver.sleep(2000);
await driver.findElement(By.xpath("//textarea[@name='comment']")).sendKeys("Please deliver quickly.");
await driver.findElement(By.id("button-shipping-method")).click();
//select privacy policy
await driver.sleep(2000);
await driver.findElement(By.xpath("//input[@name='agree']")).click();
await driver.findElement(By.id("button-payment-method")).click();
//confirm order
await driver.sleep(3000);
await driver.findElement(By.id("button-confirm")).click();
await driver.quit();
}
test();