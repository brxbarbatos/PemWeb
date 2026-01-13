<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

class Pegawai extends Model
{
    //
    protected $table = 'pegawais';
    protected $primaryKey ='id';
    protected $fillable = ['nama','jabatan','jenis_kelamin','tanggal_lahir','foto'];

    public static function getAllData(){
        return self::all();
    }

    public static function addData($data){
        return self::create($data);
    }

    public static function updateData($idTarget, $data){
        return self::where('id',$idTarget)->update($data);
    }

    public static function deleteData($idTarget){
        return self::where('id',$idTarget)->delete();
    }
}
