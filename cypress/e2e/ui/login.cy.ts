import { loginPage } from '../pages/LoginPage';
import users from '../../fixtures/testData.json';



describe("US5 – Login", () => {

  it("logs in successfully with valid credentials", () => {
    loginPage.visit();
    loginPage.fillEmail(users.jane.email);
    loginPage.fillPassword(users.jane.password);
    loginPage.submit();
    loginPage.assertLoggedIn();   // ✅ now works
  });

  it("shows required validation messages for empty fields", () => {
    loginPage.visit();
    loginPage.submit();
    loginPage.assertEmailRequired();
    loginPage.assertPasswordRequired();
  });

});
