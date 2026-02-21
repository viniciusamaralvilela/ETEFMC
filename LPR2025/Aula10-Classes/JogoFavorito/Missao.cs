using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JogoFavorito
{
    internal class Missao
    {

        public void missaocumprida(string nome, string item)
        {
            if (nome == "Franklin")
            {
                Console.WriteLine($"Sua missão com o " + nome + " é achar o dinheiro na loja de roupa. Para isso, leve o seu " + item + " para melhor procura");
            }
            else if(nome == "Michael")
            {
                Console.WriteLine($"Sua missão com o " + nome + " é assaltar um banco. Para isso, leve a sua " + item + " para melhor êxito na missão");
            }
            else if(nome == "Trevor")
            {
                Console.WriteLine($"Sua missão com o " + nome + " é se vingar de Michael. Para isso, leve a sua " + item + " para pega-lo desprevinido");
            }
            else
            {
                Console.WriteLine("Missão não encontrada.");
            }
        }

    }
}
