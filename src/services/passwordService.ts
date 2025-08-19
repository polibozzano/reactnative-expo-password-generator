import { PasswordOptions } from "components/PasswordControls/PasswordControls";

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUM = "0123456789";
const SYM = "!@#$%^&*()+";

function pickCharacters(password:string): string {
    const index = Math.floor(Math.random() * password.length);
    return password[index];
}

export default function generatePassword(options: PasswordOptions) {
    let password = '';

    if (options.uppercase) password += UPPER;
    if (options.lowercase) password += LOWER;
    if (options.numbers) password += NUM;
    if (options.symbols) password += SYM;

    if (!password) {
        throw new Error("Select at least one option: uppercase, lowercase, numbers or symbols.");
    };

    let result = '';
    for (let index = 0; index < options.length; index++) {
        result += pickCharacters(password);
    }
    return result;

}