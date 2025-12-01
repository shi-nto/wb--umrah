<?php

namespace App\Filament\Resources;

use App\Filament\Resources\EventResource\Pages;
use App\Models\Event;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class EventResource extends Resource
{
    protected static ?string $model = Event::class;

    protected static ?string $navigationIcon = 'heroicon-o-calendar';

    protected static ?string $navigationGroup = 'Pilgrimage Management';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\TextInput::make('code')
                    ->label('Event Code')
                    ->required()
                    ->unique()
                    ->maxLength(255),
                Forms\Components\TextInput::make('depart_city')
                    ->label('Departure City')
                    ->required()
                    ->maxLength(255),
                Forms\Components\TextInput::make('destinations')
                    ->label('Destinations')
                    ->required()
                    ->maxLength(255),
                Forms\Components\DatePicker::make('depart_date')
                    ->label('Departure Date')
                    ->required(),
                Forms\Components\DatePicker::make('return_date')
                    ->label('Return Date')
                    ->required(),
                Forms\Components\Textarea::make('description')
                    ->label('Description')
                    ->rows(3),
            ])->columns(2);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('code')
                    ->label('Code')
                    ->searchable(),
                Tables\Columns\TextColumn::make('depart_city')
                    ->label('Departure City')
                    ->searchable(),
                Tables\Columns\TextColumn::make('destinations')
                    ->label('Destinations')
                    ->searchable(),
                Tables\Columns\TextColumn::make('depart_date')
                    ->label('Depart')
                    ->date(),
                Tables\Columns\TextColumn::make('return_date')
                    ->label('Return')
                    ->date(),
            ])
            ->filters([
                //
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListEvents::route('/'),
            'create' => Pages\CreateEvent::route('/create'),
            'edit' => Pages\EditEvent::route('/{record}/edit'),
        ];
    }
}
