using Funcionario;

Console.WriteLine("Programa que facilita o valor liquido que um funcionario ganha");
Console.WriteLine("Digite o nome do funcionario");
string nome = Console.ReadLine()!;
Console.WriteLine("Digite o salario bruto do funcionario");
double salario = double.Parse(Console.ReadLine()!);
DadosDoFuncionario funcionario = new DadosDoFuncionario();
funcionario.nome = nome;
funcionario.salario = salario;
Console.WriteLine($"Funcionario: {funcionario.nome}");
Console.WriteLine($"Salario Liquido: {funcionario.SalarioLiquido():F2}");