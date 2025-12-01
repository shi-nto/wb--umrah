<?php

namespace App\Filament\Resources;

use App\Filament\Resources\PilgrimResource\Pages;
use App\Models\Pilgrim;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class PilgrimResource extends Resource
{
    protected static ?string $model = Pilgrim::class;

    protected static ?string $navigationIcon = 'heroicon-o-users';

    protected static ?string $navigationGroup = 'Pilgrimage Management';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Section::make('Personal Information')
                    ->description('Basic pilgrim details')
                    ->schema([
                        Forms\Components\Select::make('type_pilgrim')
                            ->label('Pilgrim Type')
                            ->options(['Nouveau' => 'Nouveau', 'Expérimenté' => 'Expérimenté'])
                            ->required(),
                        Forms\Components\Select::make('sexe')
                            ->label('Gender')
                            ->options(['Homme' => 'Homme', 'Femme' => 'Femme'])
                            ->required(),
                        Forms\Components\TextInput::make('nom_francais')
                            ->label('Last Name (French)')
                            ->required()
                            ->maxLength(255),
                        Forms\Components\TextInput::make('prenom_francais')
                            ->label('First Name (French)')
                            ->required()
                            ->maxLength(255),
                    ])->columns(2),
                Forms\Components\Section::make('Arabic Information')
                    ->description('Arabic name details')
                    ->schema([
                        Forms\Components\TextInput::make('nom_arabe')
                            ->label('Last Name (Arabic)')
                            ->maxLength(255),
                        Forms\Components\TextInput::make('prenom_arabe')
                            ->label('First Name (Arabic)')
                            ->maxLength(255),
                    ])->columns(2),
                Forms\Components\Section::make('Contact & Health')
                    ->description('Contact and health information')
                    ->schema([
                        Forms\Components\DatePicker::make('date_naissance')
                            ->label('Date of Birth')
                            ->required(),
                        Forms\Components\TextInput::make('ville')
                            ->label('City')
                            ->required()
                            ->maxLength(255),
                        Forms\Components\TextInput::make('tel_1')
                            ->label('Primary Phone')
                            ->required()
                            ->tel()
                            ->maxLength(20),
                        Forms\Components\TextInput::make('tel_2')
                            ->label('Secondary Phone')
                            ->tel()
                            ->maxLength(20),
                        Forms\Components\TextInput::make('type_diabete')
                            ->label('Diabetes Type')
                            ->maxLength(100),
                        Forms\Components\Textarea::make('commentaire')
                            ->label('Comments')
                            ->rows(3),
                    ])->columns(2),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('prenom_francais')
                    ->label('First Name')
                    ->searchable(),
                Tables\Columns\TextColumn::make('nom_francais')
                    ->label('Last Name')
                    ->searchable(),
                Tables\Columns\TextColumn::make('type_pilgrim')
                    ->label('Type')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'Nouveau' => 'blue',
                        'Expérimenté' => 'green',
                    }),
                Tables\Columns\TextColumn::make('sexe')
                    ->label('Gender'),
                Tables\Columns\TextColumn::make('tel_1')
                    ->label('Phone')
                    ->searchable(),
                Tables\Columns\TextColumn::make('ville')
                    ->label('City')
                    ->searchable(),
                Tables\Columns\TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('type_pilgrim')
                    ->options(['Nouveau' => 'Nouveau', 'Expérimenté' => 'Expérimenté']),
                Tables\Filters\SelectFilter::make('sexe')
                    ->options(['Homme' => 'Homme', 'Femme' => 'Femme']),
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

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListPilgrims::route('/'),
            'create' => Pages\CreatePilgrim::route('/create'),
            'edit' => Pages\EditPilgrim::route('/{record}/edit'),
        ];
    }
}
