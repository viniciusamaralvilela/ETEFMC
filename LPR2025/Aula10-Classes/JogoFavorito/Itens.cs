using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JogoFavorito
{
    internal class Itens
    {
        public string item;

        public string itemSelecionado(string Name)
        {
            if (Name == "Franklin")
            {
                item = "Cachorro";
                return item;
            }
            else if (Name == "Michael")
            {
                item = "Arma de fogo";
                return item;
            }
            else if (Name == "Trevor")
            {
                item = "Arma branca";
                return item;
            }
            else {            
                return "";
            }
        }
    }
}
