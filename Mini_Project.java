import java.util.*;

class Main {
    public static void print(String name){
        System.out.print(name);
    };
    
    public static void main(String[] args){
        print("         MINI PROJECT     \n");
        Scanner sc = new Scanner(System.in);
        
        int my_num=(int)(Math.random()*3 + 1);
        int user_num;

        print(" Your Turn: \n 1: Rock \n 2: Paper \n 3: Sciccor \n\n");


        do{
            print("Guess the number (0-3): ");
            user_num= sc.nextInt(); 
            if(user_num == my_num){
                print(" CORRECT GUESS !!!!! \n");
                break;
            }
            else{
                print(" WRONG GUESS \n");
            }
        }
        while(my_num>=0);
        print("My Guess is: ");

        String ans;
        if(my_num == 1){
            ans="Rock";
        }
        else if(my_num == 2){
            ans="Paper";
        }
        else{
            ans="Scissor";
        }
        System.out.println(ans);
        sc.close();
    };
}