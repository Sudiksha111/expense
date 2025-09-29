import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Calculator as CalculatorIcon, Plus, Minus, X, Divide, Delete, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CalculatorProps {
  onAddExpense: (category: string, amount: number) => void;
}

export default function Calculator({ onAddExpense }: CalculatorProps) {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  
  // Form data for adding expense
  const [expenseCategory, setExpenseCategory] = useState("");
  
  const { toast } = useToast();

  const inputNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.");
      setWaitingForOperand(false);
    } else if (display.indexOf(".") === -1) {
      setDisplay(display + ".");
    }
  };

  const clear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);
      
      const calculation = `${currentValue} ${getOperationSymbol(operation)} ${inputValue} = ${newValue}`;
      setHistory(prev => [...prev.slice(-4), calculation]);
      
      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case "ADD":
        return firstValue + secondValue;
      case "SUBTRACT":
        return firstValue - secondValue;
      case "MULTIPLY":
        return firstValue * secondValue;
      case "DIVIDE":
        return firstValue / secondValue;
      case "EQUALS":
        return secondValue;
      default:
        return secondValue;
    }
  };

  const getOperationSymbol = (op: string): string => {
    switch (op) {
      case "ADD": return "+";
      case "SUBTRACT": return "-";
      case "MULTIPLY": return "×";
      case "DIVIDE": return "÷";
      default: return "";
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      performOperation("EQUALS");
      setOperation(null);
      setPreviousValue(null);
      setWaitingForOperand(true);
    }
  };

  const handleAddExpense = () => {
    if (!expenseCategory.trim()) {
      toast({
        title: "Category Required",
        description: "Please enter an expense category.",
        variant: "destructive"
      });
      return;
    }

    const amount = parseFloat(display);
    if (isNaN(amount) || amount <= 0) {
      toast({
        title: "Invalid Amount", 
        description: "Please calculate a valid positive amount.",
        variant: "destructive"
      });
      return;
    }

    onAddExpense(expenseCategory, amount);
    setExpenseCategory("");
    clear();
    
    toast({
      title: "Expense Added",
      description: `Added ${expenseCategory}: $${amount.toFixed(2)}`,
    });
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <Card className="w-full max-w-sm shadow-elegant bg-gradient-card">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <CalculatorIcon className="w-5 h-5 text-primary" />
          Calculator
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Display */}
        <div className="bg-muted/50 rounded-lg p-4 border-2 border-primary/20">
          <div className="text-right">
            <div className="text-2xl font-bold text-foreground min-h-[2rem] break-all">
              {display}
            </div>
            {operation && previousValue !== null && (
              <div className="text-sm text-muted-foreground">
                {previousValue} {getOperationSymbol(operation)}
              </div>
            )}
          </div>
        </div>

        {/* Calculator Buttons */}
        <div className="grid grid-cols-4 gap-2">
          {/* Row 1 */}
          <Button 
            onClick={clear}
            variant="outline"
            className="h-12 text-expense border-expense/50 hover:bg-expense/10"
          >
            C
          </Button>
          <Button 
            onClick={() => {
              if (display.length > 1) {
                setDisplay(display.slice(0, -1));
              } else {
                setDisplay("0");
              }
            }}
            variant="outline" 
            className="h-12"
          >
            <Delete className="w-4 h-4" />
          </Button>
          <Button 
            onClick={() => performOperation("DIVIDE")}
            variant="outline"
            className="h-12 bg-primary/10 border-primary/50 text-primary hover:bg-primary/20"
          >
            <Divide className="w-4 h-4" />
          </Button>
          <Button 
            onClick={() => performOperation("MULTIPLY")}
            variant="outline"
            className="h-12 bg-primary/10 border-primary/50 text-primary hover:bg-primary/20"
          >
            <X className="w-4 h-4" />
          </Button>

          {/* Row 2 */}
          <Button onClick={() => inputNumber("7")} variant="outline" className="h-12">7</Button>
          <Button onClick={() => inputNumber("8")} variant="outline" className="h-12">8</Button>
          <Button onClick={() => inputNumber("9")} variant="outline" className="h-12">9</Button>
          <Button 
            onClick={() => performOperation("SUBTRACT")}
            variant="outline"
            className="h-12 bg-primary/10 border-primary/50 text-primary hover:bg-primary/20"
          >
            <Minus className="w-4 h-4" />
          </Button>

          {/* Row 3 */}
          <Button onClick={() => inputNumber("4")} variant="outline" className="h-12">4</Button>
          <Button onClick={() => inputNumber("5")} variant="outline" className="h-12">5</Button>
          <Button onClick={() => inputNumber("6")} variant="outline" className="h-12">6</Button>
          <Button 
            onClick={() => performOperation("ADD")}
            variant="outline"
            className="h-12 bg-primary/10 border-primary/50 text-primary hover:bg-primary/20"
          >
            <Plus className="w-4 h-4" />
          </Button>

          {/* Row 4 */}
          <Button onClick={() => inputNumber("1")} variant="outline" className="h-12">1</Button>
          <Button onClick={() => inputNumber("2")} variant="outline" className="h-12">2</Button>
          <Button onClick={() => inputNumber("3")} variant="outline" className="h-12">3</Button>
          <Button 
            onClick={handleEquals}
            variant="default"
            className="h-12 row-span-2 bg-gradient-primary hover:shadow-glow transition-all duration-300"
          >
            =
          </Button>

          {/* Row 5 */}
          <Button onClick={() => inputNumber("0")} variant="outline" className="h-12 col-span-2">0</Button>
          <Button onClick={inputDecimal} variant="outline" className="h-12">.</Button>
        </div>

        {/* History */}
        {history.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">History</Label>
              <Button 
                onClick={clearHistory}
                size="sm"
                variant="ghost"
                className="h-6 px-2"
              >
                <RotateCcw className="w-3 h-3" />
              </Button>
            </div>
            <div className="max-h-24 overflow-y-auto space-y-1">
              {history.map((calculation, index) => (
                <Badge 
                  key={index}
                  variant="outline" 
                  className="w-full justify-start text-xs p-2 font-mono"
                >
                  {calculation}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Add Expense Section */}
        <div className="pt-4 border-t border-border space-y-3">
          <Label className="text-sm font-medium">Quick Add Expense</Label>
          <Input
            placeholder="Enter category (e.g., Food, Gas)"
            value={expenseCategory}
            onChange={(e) => setExpenseCategory(e.target.value)}
            className="text-sm"
          />
          <Button 
            onClick={handleAddExpense}
            className="w-full bg-gradient-success hover:shadow-glow transition-all duration-300"
            size="sm"
          >
            Add ${parseFloat(display) || 0} Expense
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}