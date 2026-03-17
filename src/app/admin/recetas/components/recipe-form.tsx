'use client';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useRecipeForm } from '../hooks/use-recipe-form';
import { IMenuDigital_Recipe, IRecipeIngredient, IInventory_DTOGet } from '@/interfaces';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChevronDown, ChevronUp, Plus, Edit, Trash2 } from 'lucide-react';
import { useState } from 'react';

// Componente para el formulario de ingrediente
function IngredientForm({
  inventoryItems,
  loadingInventory,
  onSave,
  onCancel,
  initialData
}: {
  inventoryItems: IInventory_DTOGet[];
  loadingInventory: boolean;
  onSave: (data: Omit<IRecipeIngredient, 'id' | 'recipeId' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
  initialData?: IRecipeIngredient | null;
}) {
  const [selectedProduct, setSelectedProduct] = useState<string>(initialData?.ingredientId || '');
  const [quantity, setQuantity] = useState<string>(initialData?.quantity.toString() || '');
  const [unit, setUnit] = useState<string>(initialData?.unit || '');
  const [loss, setLoss] = useState<string>(initialData?.loss.toString() || '0');

  // Auto-llenar unidad cuando se selecciona un producto
  const handleProductChange = (productId: string) => {
    setSelectedProduct(productId);
    const product = inventoryItems.find(p => p.id === productId);
    if (product) {
      setUnit(product.unit);
    }
  };

  const handleSave = () => {
    if (!selectedProduct || !quantity || !unit) return;

    onSave({
      ingredientId: selectedProduct,
      quantity: parseFloat(quantity),
      unit,
      loss: parseFloat(loss) || 0,
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="text-sm font-medium">Producto *</label>
        <Select value={selectedProduct} onValueChange={handleProductChange} disabled={loadingInventory}>
          <SelectTrigger>
            <SelectValue placeholder={loadingInventory ? 'Cargando productos...' : 'Seleccionar producto'} />
          </SelectTrigger>
          <SelectContent>
            {inventoryItems.map((product) => (
              <SelectItem key={product.id} value={product.id}>
                {product.name} ({product.unit})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="text-sm font-medium">Cantidad *</label>
        <Input
          type="number"
          step="0.01"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="0.00"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Unidad *</label>
        <Input
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          placeholder="kg, g, l, ml..."
          disabled={!!selectedProduct} // Deshabilitar si se auto-llenó
        />
      </div>

      <div>
        <label className="text-sm font-medium">Pérdida (%)</label>
        <Input
          type="number"
          step="0.1"
          value={loss}
          onChange={(e) => setLoss(e.target.value)}
          placeholder="0"
        />
      </div>

      <div className="md:col-span-2 flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="button" onClick={handleSave} disabled={!selectedProduct || !quantity || !unit}>
          {initialData ? 'Actualizar' : 'Agregar'}
        </Button>
      </div>
    </div>
  );
}

// Componente para mostrar un ingrediente individual
function IngredientItem({
  ingredient,
  inventoryItems,
  onEdit,
  onDelete
}: {
  ingredient: IRecipeIngredient;
  inventoryItems: IInventory_DTOGet[];
  onEdit: () => void;
  onDelete: () => void;
}) {
  const product = inventoryItems.find(p => p.id === ingredient.ingredientId);

  return (
    <div className="flex items-center justify-between p-3 bg-background border rounded-lg">
      <div className="flex-1">
        <div className="font-medium">{product?.name || 'Producto no encontrado'}</div>
        <div className="text-sm text-muted-foreground">
          {ingredient.quantity} {ingredient.unit}
          {ingredient.loss > 0 && ` (${ingredient.loss}% pérdida)`}
        </div>
      </div>
      <div className="flex space-x-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onEdit}
          className="h-8 w-8 p-0"
        >
          <Edit className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onDelete}
          className="h-8 w-8 p-0 text-destructive hover:text-destructive"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

interface RecipeFormProps {
  onSubmit: (data: IMenuDigital_Recipe) => void;
  onCancel: () => void;
  initialData?: IMenuDigital_Recipe;
  isEdit?: boolean;
  isPending?: boolean;
}

export function RecipeForm({ onSubmit, onCancel, initialData, isEdit = false, isPending = false }: RecipeFormProps) {
  // Si hay initialData, mostrar el platillo como campo de solo lectura
  const selectedMenuItem = initialData
    ? {
        id: initialData.id,
        name: initialData.menuDigitalName,
        categoryName: initialData.categoryName,
      }
    : null;
  const {
    form,
    handleSubmit,
    menuItems,
    loadingMenuItems,
    ingredients,
    inventoryItems,
    loadingInventory,
    showIngredientsForm,
    editingIngredient,
    setShowIngredientsForm,
    addIngredient,
    updateIngredient,
    removeIngredient,
    startEditingIngredient,
    cancelEditingIngredient,
  } = useRecipeForm({ onSubmit, initialData });

  // Estado local para controlar la expansión de la sección de ingredientes
  const [ingredientsExpanded, setIngredientsExpanded] = useState(false);

  return (
    <div className="border rounded-lg p-4 mb-4 bg-muted/20">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          {/* Mostrar platillo seleccionado (solo lectura) */}
          {selectedMenuItem && (
            <div className="space-y-2">
              <label className="text-sm font-medium">Platillo Seleccionado</label>
              <div className="p-3 bg-muted rounded-md">
                <div className="font-medium">{selectedMenuItem.name}</div>
                <div className="text-sm text-muted-foreground">{selectedMenuItem.categoryName}</div>
              </div>
            </div>
          )}

          {/* Selector de platillo (solo si no hay initialData) */}
          {!initialData && (
            <FormField
              control={form.control}
              name="menuDigitalId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Platillo *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} disabled={loadingMenuItems}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue
                          placeholder={loadingMenuItems ? 'Cargando platillos...' : 'Selecciona un platillo'}
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {menuItems?.map((item) => (
                        <SelectItem key={item.id} value={item.id}>
                          {item.name} - {item.categoryName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          <FormField
            control={form.control}
            name="preparationMode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Modo de Preparación</FormLabel>
                <FormControl>
                  <Textarea
                    rows={3}
                    placeholder="Describe cómo preparar este platillo..."
                    className="resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Sección de Ingredientes */}
          <div className="space-y-4">
            <div
              className="flex items-center justify-between p-3 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted/70 transition-colors"
              onClick={() => setIngredientsExpanded(!ingredientsExpanded)}
            >
              <h3 className="text-lg font-medium">Ingredientes</h3>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">
                  {ingredients.length} ingrediente{ingredients.length !== 1 ? 's' : ''}
                </span>
                {ingredientsExpanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </div>
            </div>

            {ingredientsExpanded && (
              <div className="space-y-4 pl-4 border-l-2 border-muted">
                {/* Formulario para agregar/editar ingrediente */}
                {showIngredientsForm && (
                  <div className="p-4 bg-muted/20 rounded-lg">
                    <h4 className="text-md font-medium mb-3">
                      {editingIngredient ? 'Editar Ingrediente' : 'Agregar Ingrediente'}
                    </h4>
                    <IngredientForm
                      inventoryItems={inventoryItems}
                      loadingInventory={loadingInventory}
                      onSave={editingIngredient ? (data) => updateIngredient(editingIngredient.id, data) : addIngredient}
                      onCancel={cancelEditingIngredient}
                      initialData={editingIngredient}
                    />
                  </div>
                )}

                {/* Botón para mostrar formulario */}
                {!showIngredientsForm && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowIngredientsForm(true)}
                    className="w-full"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Agregar Ingrediente
                  </Button>
                )}

                {/* Lista de ingredientes agregados */}
                {ingredients.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-md font-medium">Ingredientes Agregados</h4>
                    {ingredients.map((ingredient) => (
                      <IngredientItem
                        key={ingredient.id}
                        ingredient={ingredient}
                        inventoryItems={inventoryItems}
                        onEdit={() => startEditingIngredient(ingredient)}
                        onDelete={() => removeIngredient(ingredient.id)}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onCancel} disabled={isPending}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Guardando...' : isEdit ? 'Actualizar Receta' : 'Crear Receta'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
