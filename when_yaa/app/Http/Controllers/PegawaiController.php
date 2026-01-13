<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Pegawai;

class PegawaiController extends Controller
{
    public function index(){
        $data = Pegawai::getAllData();
        return view('pegawai',compact('data'));
    }

    public function store(Request $r){
        $data = $r->only(['nama','jabatan','jenis_kelamin','tanggal_lahir']);
        if($r->hasFile('foto')){
            $data['foto'] = $r->file('foto')->store('foto_pegawai','public');
        }
        Pegawai::addData($data);
        return back()->with("success","Data baru pegawai berhasil disimpan.");
    }

    public function edit(Request $r, $id){
        $datanya = $r->only(['nama','jabatan','jenis_kelamin','tanggal_lahir']);
        if($r->hasFile('foto')){
            $datanya['foto'] = $r->file('foto')->store('foto_pegawai','public');
        }
        Pegawai::updateData($id, $datanya);
        return back()->with("success","Data pegawai berhasil diupdate."); 
    }

    public function delete( $id){
        Pegawai::deleteData($id);
        return back()->with("success","Data pegawai berhasil dihapus.");
    }
}
