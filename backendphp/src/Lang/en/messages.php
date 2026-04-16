<?php
return [
    'medico' => [
        'created'   => 'Doctor created successfully',
        'updated'   => 'Doctor updated successfully',
        'deleted'   => 'Doctor deleted successfully',
        'not_found' => 'Doctor not found',
        'conflict'  => 'A doctor with this CRM already exists in that state',
    ],
    'validation' => [
        'failed' => 'Invalid data',
        'nome' => [
            'required'   => 'Name is required',
            'max_length' => 'Name must be at most 120 characters',
        ],
        'CRM' => [
            'required' => 'CRM is required',
            'format'   => 'CRM must contain 4 to 20 digits only',
        ],
        'UFCRM' => [
            'required' => 'State code (UF) is required',
            'format'   => 'State code must be exactly 2 letters',
        ],
    ],
    'request' => [
        'invalid_json' => 'Invalid JSON body',
        'not_found'    => 'Route not found',
    ],
];
