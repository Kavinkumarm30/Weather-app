import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        String str = sc.nextLine();

        // if empty string
        if (str.length() == 0) {
            System.out.print(-1);
            return;
        }

        int count = 0;

        for (int i = 0; i < str.length(); i++) {
            char c = str.charAt(i);

            if (Character.isLetterOrDigit(c)) {
                count++;
            }
        }

        System.out.print(count);
    }
}
