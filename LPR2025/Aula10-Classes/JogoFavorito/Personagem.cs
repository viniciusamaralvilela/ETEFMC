using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JogoFavorito
{
    internal class Personagem
    {
        public int personagem;
        public string Nome;

        public void Decidir()
        {
            switch (personagem)
            {
                case 1:
                    Console.WriteLine("Você escolheu Franklin!");
                    Nome = "Franklin";
                    break;
                case 2:
                    Console.WriteLine("Você escolheu Michael!");
                    Nome = "Michael";
                    break;
                case 3:
                    Console.WriteLine("Você escolheu Trevor!");
                    Nome = "Trevor";
                    break;
                default:
                    Console.WriteLine("Opção inválida. Por favor, escolha 1, 2 ou 3.");
                    break;
            }
        }
    }
}
