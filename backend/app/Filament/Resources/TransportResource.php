<?php

namespace App\Filament\Resources;

use App\Filament\Resources\TransportResource\Pages;
use App\Models\Transport;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class TransportResource extends Resource
{
    protected static ?string $model = Transport::class;

    protected static ?string $navigationIcon = 'heroicon-o-truck';

    protected static ?string $navigationGroup = 'Transportation';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\TextInput::make('type')
                    ->label('Transport Type')
                    ->required()
                    ->maxLength(255),
                Forms\Components\TextInput::make('provider')
                    ->label('Provider')
                    ->required()
                    ->maxLength(255),
                Forms\Components\TextInput::make('reference')
                    ->label('Reference')
                    ->required()
                    ->unique()
                    ->maxLength(255),
                Forms\Components\TextInput::make('depart_city')
                    ->label('Departure City')
                    ->required()
                    ->maxLength(255),
                Forms\Components\TextInput::make('arrive_city')
                    ->label('Arrival City')
                    ->required()
                    ->maxLength(255),
                Forms\Components\DateTimePicker::make('depart_date')
                    ->label('Departure Date')
                    ->required(),
                Forms\Components\DateTimePicker::make('arrive_date')
                    ->label('Arrival Date')
                    ->required(),
                Forms\Components\Select::make('status')
                    ->label('Status')
                    ->options(['Available' => 'Available', 'Booked' => 'Booked', 'Cancelled' => 'Cancelled'])
                    ->required(),
                Forms\Components\TextInput::make('price')
                    ->label('Price')
                    ->required()
                    ->numeric()
                    ->minValue(0),
            ])->columns(2);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('type')
                    ->label('Type')
                    ->searchable(),
                Tables\Columns\TextColumn::make('provider')
                    ->label('Provider')
                    ->searchable(),
                Tables\Columns\TextColumn::make('reference')
                    ->label('Reference')
                    ->searchable(),
                Tables\Columns\TextColumn::make('depart_city')
                    ->label('From'),
                Tables\Columns\TextColumn::make('arrive_city')
                    ->label('To'),
                Tables\Columns\TextColumn::make('status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'Available' => 'green',
                        'Booked' => 'orange',
                        'Cancelled' => 'red',
                    }),
                Tables\Columns\TextColumn::make('price')
                    ->label('Price')
                    ->money('EUR'),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('status'),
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
            'index' => Pages\ListTransports::route('/'),
            'create' => Pages\CreateTransport::route('/create'),
            'edit' => Pages\EditTransport::route('/{record}/edit'),
        ];
    }
}
